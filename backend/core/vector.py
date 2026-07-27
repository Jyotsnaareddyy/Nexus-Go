import os
import uuid
from qdrant_client import QdrantClient
from qdrant_client.http.models import Distance, VectorParams, PointStruct

QDRANT_URL = os.getenv("QDRANT_URL", "localhost")
QDRANT_PORT = int(os.getenv("QDRANT_PORT", 6333))
COLLECTION_NAME = "nexus-go_code"

try:
    from sentence_transformers import SentenceTransformer
    encoder = SentenceTransformer('all-MiniLM-L6-v2')
    VECTOR_SIZE = 384
except ImportError:
    encoder = None
    VECTOR_SIZE = 384
    import random

class VectorStore:
    def __init__(self):
        try:
            self.client = QdrantClient(host=QDRANT_URL, port=QDRANT_PORT)
            # Ensure collection exists
            collections = self.client.get_collections().collections
            if not any(c.name == COLLECTION_NAME for c in collections):
                self.client.create_collection(
                    collection_name=COLLECTION_NAME,
                    vectors_config=VectorParams(size=VECTOR_SIZE, distance=Distance.COSINE)
                )
        except Exception as e:
            print(f"Failed to connect to Qdrant: {e}")
            self.client = None

    def embed_text(self, text: str):
        if encoder:
            return encoder.encode(text).tolist()
        # Mock embedding for MVP without ML models installed
        return [random.uniform(-1.0, 1.0) for _ in range(VECTOR_SIZE)]

    def index_code_chunks(self, repo_id: int, file_path: str, content: str):
        if not self.client: return
        
        # Extremely basic chunking: just index first 1000 chars for the MVP
        chunk = content[:1000] 
        vector = self.embed_text(chunk)
        
        self.client.upsert(
            collection_name=COLLECTION_NAME,
            points=[
                PointStruct(
                    id=str(uuid.uuid4()),
                    vector=vector,
                    payload={"repo_id": repo_id, "file_path": file_path, "content": chunk}
                )
            ]
        )

    def semantic_search(self, repo_id: int, query: str, limit: int = 5):
        if not self.client: return []
        
        query_vector = self.embed_text(query)
        
        results = self.client.search(
            collection_name=COLLECTION_NAME,
            query_vector=query_vector,
            query_filter={
                "must": [{"key": "repo_id", "match": {"value": repo_id}}]
            },
            limit=limit
        )
        
        return [{"file": r.payload["file_path"], "snippet": r.payload["content"], "score": r.score} for r in results]

vector_store = VectorStore()
