from fastapi import FastAPI, BackgroundTasks, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
import shutil
import subprocess
import os

from models import engine, Base, Repository, RepositoryMetrics
from core.scanner import scan_repository_local
from core.ast_parser import populate_graph_with_repo
from core.graph import neo4j_conn
from core.github import fetch_recent_commits, calculate_file_churn, fetch_pull_requests, fetch_issues, fetch_workflows
from core.debt import calculate_technical_debt, predict_repository_risk
from core.vector import vector_store

# Ensure tables exist
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Nexus Go API", description="Backend for Nexus Go Engineering Intelligence Platform")

class RepoRequest(BaseModel):
    url: str

def get_db():
    from sqlalchemy.orm import sessionmaker
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def clone_and_scan(repo_url: str, repo_id: int):
    # Setup temporary directory
    repo_name = repo_url.split("/")[-1].replace(".git", "")
    clone_dir = f"./temp_repos/{repo_name}"
    
    # Simple subprocess clone for testing
    if not os.path.exists("./temp_repos"):
        os.makedirs("./temp_repos")
        
    if not os.path.exists(clone_dir):
        subprocess.run(["git", "clone", repo_url, clone_dir], check=False)
        
    # Run scan
    results = scan_repository_local(clone_dir)
    
    # Populate Neo4j graph
    populate_graph_with_repo(repo_id, clone_dir)
    
    # Index for Semantic Search in Qdrant
    for root, dirs, files in os.walk(clone_dir):
        dirs[:] = [d for d in dirs if d not in [".git", "node_modules", "venv", "__pycache__"]]
        for file in files:
            if file.endswith((".py", ".ts", ".tsx", ".js", ".jsx")):
                fpath = os.path.join(root, file)
                try:
                    with open(fpath, "r", encoding="utf-8") as f:
                        content = f.read()
                    vector_store.index_code_chunks(repo_id, os.path.relpath(fpath, clone_dir), content)
                except Exception:
                    pass
    
    # Save to db
    from sqlalchemy.orm import sessionmaker
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = SessionLocal()
    
    metrics = db.query(RepositoryMetrics).filter(RepositoryMetrics.repository_id == repo_id).first()
    if not metrics:
        metrics = RepositoryMetrics(repository_id=repo_id)
        db.add(metrics)
        
    metrics.total_files = results["total_files"]
    metrics.total_loc = results["total_loc"]
    # fake complexity score based on loc
    metrics.complexity_score = results["total_loc"] / 100.0 if results["total_loc"] > 0 else 0
    
    db.commit()
    db.close()
    
    # cleanup
    try:
        shutil.rmtree(clone_dir, ignore_errors=True)
    except:
        pass

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Welcome to Nexus Go API"}

@app.post("/api/scan")
def trigger_scan(req: RepoRequest, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    # Check if repo exists
    repo = db.query(Repository).filter(Repository.url == req.url).first()
    if not repo:
        name = req.url.split("/")[-1].replace(".git", "")
        owner = req.url.split("/")[-2] if "/" in req.url else "unknown"
        repo = Repository(name=name, url=req.url, owner=owner)
        db.add(repo)
        db.commit()
        db.refresh(repo)
        
    background_tasks.add_task(clone_and_scan, req.url, repo.id)
    return {"status": "scanning_started", "repository_id": repo.id}

@app.get("/api/repository/{repo_id}")
def get_repository(repo_id: int, db: Session = Depends(get_db)):
    repo = db.query(Repository).filter(Repository.id == repo_id).first()
    if not repo:
        return {"error": "Not found"}
        
    metrics = db.query(RepositoryMetrics).filter(RepositoryMetrics.repository_id == repo_id).first()
    return {
        "id": repo.id,
        "name": repo.name,
        "url": repo.url,
        "metrics": {
            "total_files": metrics.total_files if metrics else 0,
            "total_loc": metrics.total_loc if metrics else 0,
            "complexity_score": metrics.complexity_score if metrics else 0.0
        }
    }

@app.get("/api/repository/{repo_id}/architecture")
def get_architecture(repo_id: int):
    nodes_query = "MATCH (n) WHERE n.repo_id = $repo_id RETURN id(n) as id, labels(n)[0] as label, n.path as path, n.name as name"
    edges_query = "MATCH (s)-[r]->(t) WHERE s.repo_id = $repo_id RETURN id(s) as source, id(t) as target, type(r) as type"
    
    nodes = neo4j_conn.query(nodes_query, {"repo_id": repo_id})
    edges = neo4j_conn.query(edges_query, {"repo_id": repo_id})
    
    return {
        "nodes": [{"id": record["id"], "label": record["label"], "name": record["name"] or record["path"]} for record in (nodes or [])],
        "edges": [{"source": record["source"], "target": record["target"], "type": record["type"]} for record in (edges or [])]
    }

@app.get("/api/repository/{repo_id}/intelligence")
def get_intelligence(repo_id: int, db: Session = Depends(get_db)):
    repo = db.query(Repository).filter(Repository.id == repo_id).first()
    if not repo:
        return {"error": "Not found"}
        
    metrics = db.query(RepositoryMetrics).filter(RepositoryMetrics.repository_id == repo_id).first()
    if not metrics:
        return {"error": "Metrics not found"}
        
    # Fetch GitHub Data
    commits = fetch_recent_commits(repo.owner, repo.name)
    churn_data = calculate_file_churn(repo.owner, repo.name, commits)
    
    # Calculate Tech Debt & Risk
    debt = calculate_technical_debt(metrics.complexity_score, metrics.total_loc, churn_data)
    risk = predict_repository_risk(debt["severity"], len(commits))
    
    return {
        "technical_debt": debt,
        "risk_prediction": risk,
        "recent_commits_count": len(commits)
    }

class SearchQuery(BaseModel):
    query: str

class ConsultantQuery(BaseModel):
    issue: str

@app.post("/api/repository/{repo_id}/search")
def semantic_search(repo_id: int, payload: SearchQuery):
    results = vector_store.semantic_search(repo_id, payload.query)
    return {"results": results}

@app.post("/api/repository/{repo_id}/consultant")
def ai_consultant(repo_id: int, payload: ConsultantQuery):
    context = vector_store.semantic_search(repo_id, payload.issue, limit=2)
    snippet = context[0]["snippet"] if context else "No relevant code found."
    
    # Mock LLM Response for MVP
    advice = (
        f"Based on the semantic search of your repository, particularly looking at:\n"
        f"```\n{snippet[:200]}...\n```\n\n"
        f"I recommend decoupling this logic. High churn in this file indicates it's a bottleneck. "
        f"Consider applying the Dependency Inversion Principle here."
    )
    
    return {"advice": advice, "context_used": context}

@app.get("/api/repository/{repo_id}/issues")
def get_issues(repo_id: int, db: Session = Depends(get_db)):
    repo = db.query(Repository).filter(Repository.id == repo_id).first()
    if not repo: return {"error": "Not found"}
    prs = fetch_pull_requests(repo.owner, repo.name)
    issues = fetch_issues(repo.owner, repo.name)
    return {"pull_requests": prs, "issues": issues}

@app.get("/api/repository/{repo_id}/workflows")
def get_workflows(repo_id: int, db: Session = Depends(get_db)):
    repo = db.query(Repository).filter(Repository.id == repo_id).first()
    if not repo: return {"error": "Not found"}
    runs = fetch_workflows(repo.owner, repo.name)
    return {"workflows": runs}
