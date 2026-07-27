import os
from pathlib import Path

def detect_language(file_path: str) -> str:
    ext = Path(file_path).suffix.lower()
    languages = {
        ".py": "Python",
        ".js": "JavaScript",
        ".ts": "TypeScript",
        ".jsx": "React",
        ".tsx": "React TypeScript",
        ".java": "Java",
        ".cpp": "C++",
        ".c": "C",
        ".go": "Go",
        ".rs": "Rust",
        ".rb": "Ruby",
        ".php": "PHP",
        ".html": "HTML",
        ".css": "CSS",
    }
    return languages.get(ext, "Unknown")

def scan_repository_local(repo_path: str) -> dict:
    total_files = 0
    total_loc = 0
    languages_count = {}
    
    for root, dirs, files in os.walk(repo_path):
        # ignore common directories
        dirs[:] = [d for d in dirs if d not in [".git", "node_modules", "venv", "__pycache__"]]
        
        for file in files:
            file_path = os.path.join(root, file)
            lang = detect_language(file_path)
            
            if lang != "Unknown":
                total_files += 1
                languages_count[lang] = languages_count.get(lang, 0) + 1
                
                try:
                    with open(file_path, "r", encoding="utf-8") as f:
                        loc = sum(1 for line in f if line.strip())
                        total_loc += loc
                except Exception:
                    pass # Skip binary or unreadable files
                    
    return {
        "total_files": total_files,
        "total_loc": total_loc,
        "languages": languages_count
    }
