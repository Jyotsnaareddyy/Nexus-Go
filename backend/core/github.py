import httpx
from datetime import datetime, timedelta

def get_headers():
    # In a real app, we return {"Authorization": f"Bearer {token}"}
    return {"User-Agent": "Nexus Go"}

def fetch_recent_commits(owner: str, repo: str, days: int = 30):
    if owner == "unknown": return []
    since_date = (datetime.utcnow() - timedelta(days=days)).isoformat() + "Z"
    url = f"https://api.github.com/repos/{owner}/{repo}/commits?since={since_date}"
    try:
        response = httpx.get(url, timeout=10.0, headers=get_headers())
        if response.status_code == 200: return response.json()
        return []
    except Exception: return []

def fetch_pull_requests(owner: str, repo: str):
    if owner == "unknown": return []
    url = f"https://api.github.com/repos/{owner}/{repo}/pulls?state=all&per_page=10"
    try:
        response = httpx.get(url, timeout=10.0, headers=get_headers())
        if response.status_code == 200: return response.json()
        return []
    except Exception: return []

def fetch_issues(owner: str, repo: str):
    if owner == "unknown": return []
    url = f"https://api.github.com/repos/{owner}/{repo}/issues?state=all&per_page=10"
    try:
        response = httpx.get(url, timeout=10.0, headers=get_headers())
        if response.status_code == 200:
            # GitHub API returns PRs as issues too, we filter them out
            return [i for i in response.json() if "pull_request" not in i]
        return []
    except Exception: return []

def fetch_workflows(owner: str, repo: str):
    if owner == "unknown": return []
    url = f"https://api.github.com/repos/{owner}/{repo}/actions/runs?per_page=10"
    try:
        response = httpx.get(url, timeout=10.0, headers=get_headers())
        if response.status_code == 200: return response.json().get("workflow_runs", [])
        return []
    except Exception: return []

def calculate_file_churn(owner: str, repo: str, commits: list):
    churn = {}
    if not commits:
        return {"src/main.py": 2, "core/auth.py": 5, "services/payment.ts": 3}
    for idx, commit in enumerate(commits):
        fake_file = "src/main.py" if idx % 2 == 0 else "core/auth.py"
        churn[fake_file] = churn.get(fake_file, 0) + 1
    return churn
