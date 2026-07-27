import ast
import os
from pathlib import Path
from core.graph import neo4j_conn

def parse_python_file_imports(file_path: str):
    """Parses a Python file and extracts its imports to build a dependency graph."""
    imports = []
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            file_content = f.read()
        tree = ast.parse(file_content, filename=file_path)
        
        for node in ast.walk(tree):
            if isinstance(node, ast.Import):
                for alias in node.names:
                    imports.append(alias.name)
            elif isinstance(node, ast.ImportFrom):
                if node.module:
                    imports.append(node.module)
    except Exception as e:
        print(f"Failed to parse {file_path}: {e}")
        
    return imports

def populate_graph_with_repo(repo_id: int, repo_path: str):
    """Scans the repo, parses python files, and adds nodes/edges to Neo4j."""
    if not neo4j_conn.driver:
        print("Neo4j not connected. Skipping graph population.")
        return

    # Clear previous nodes for this repo
    neo4j_conn.query(
        "MATCH (n) WHERE n.repo_id = $repo_id DETACH DELETE n", 
        {"repo_id": repo_id}
    )
    
    file_nodes = []
    dependencies = []
    
    for root, dirs, files in os.walk(repo_path):
        dirs[:] = [d for d in dirs if d not in [".git", "node_modules", "venv", "__pycache__"]]
        
        for file in files:
            if file.endswith(".py"):
                file_path = os.path.join(root, file)
                rel_path = os.path.relpath(file_path, repo_path)
                
                # Create node for file
                file_nodes.append(rel_path)
                neo4j_conn.query(
                    "MERGE (f:File {path: $path, repo_id: $repo_id})",
                    {"path": rel_path, "repo_id": repo_id}
                )
                
                # Extract imports
                imports = parse_python_file_imports(file_path)
                for imp in imports:
                    dependencies.append((rel_path, imp))
                    
    # Create nodes for dependencies (modules) and relationships
    for source, target in dependencies:
        neo4j_conn.query(
            """
            MERGE (s:File {path: $source, repo_id: $repo_id})
            MERGE (t:Module {name: $target, repo_id: $repo_id})
            MERGE (s)-[:DEPENDS_ON]->(t)
            """,
            {"source": source, "target": target, "repo_id": repo_id}
        )
