# Nexus Go: The Engineering Intelligence Platform

> *"The operating system that understands the health, evolution, and future of your software."*

## What is Nexus Go?
Nexus Go is an advanced Engineering Intelligence Platform that goes beyond traditional code quality tools. Modern repositories contain much more than just code—they contain architecture decisions, commit history, pull requests, issues, deployment pipelines, and hidden technical debt. 

Developers and Engineering Managers usually have to inspect each of these separately across GitHub, Jira, CI/CD tools, and static analyzers. Nexus Go solves this fragmentation by building a complete, intelligent layer over your software repository. It combines static analysis, architecture reasoning, repository history, AI insights, engineering metrics, and predictive analytics into a single unified dashboard.

## Who is this for?
- **Engineering Managers & Tech Leads:** To quickly understand the true health of a repository, track technical debt, and assess release risk before merging code.
- **Software Architects:** To visualize complex dependencies, discover highly-coupled "God modules", and enforce Dependency Inversion.
- **Software Engineers:** To use the AI Consultant for context-aware refactoring advice and to find code based on semantic meaning rather than exact regex matches.

## Key Features
1. **Interactive Architecture Engine:** A stunning force-directed graph that parses your code's AST (Abstract Syntax Tree) to map dependencies visually and highlight coupling risks.
2. **Technical Debt & Evolution Engine:** Analyzes GitHub commit history to calculate dynamic "File Churn". It combines this with static complexity (LOC, Code Smells) to output an exact Technical Debt severity score in hours.
3. **Release Risk Predictor:** A probabilistic model that evaluates how likely a release is to introduce bugs based on commit velocity and debt severity.
4. **CI/CD & Issue Telemetry:** Real-time dashboards visualizing GitHub Actions workflow health and Pull Request merge velocity.
5. **AI Consultant (Vector Search):** Code is chunked and embedded into a Qdrant Vector database. You can chat with an AI that understands your specific repository architecture and can offer targeted refactoring advice.

## Technology Stack
- **Frontend:** Next.js 15, Tailwind CSS, shadcn/ui, Recharts, React Force Graph 2D.
- **Backend:** FastAPI, Python 3.11, Celery (Background workers).
- **Databases:** 
  - PostgreSQL (Relational data & metrics)
  - Neo4j (Graph data for architecture dependencies)
  - Qdrant (Vector data for semantic AI search)
  - Redis (Message broker for Celery queues)

## Local Development
To run this project locally, ensure you have Docker Desktop running.

1. Start the local environment using the provided batch script:
```bash
./start_all.bat
```
2. The script will automatically boot up the backend, frontend, databases, and Celery workers, and open `http://localhost:3000` in your browser.

## Deployment Guide
This project is fully containerized with Dockerfiles and infrastructure-as-code configurations (`render.yaml`) and is ready for cloud deployment.

1. **Databases:** Provision a managed PostgreSQL database (e.g., Supabase), a Neo4j Aura instance, and a Qdrant Cloud instance. 
2. **Backend (Render):** Connect your GitHub repo to Render as a Web Service. Point it to `backend/Dockerfile` (or use the Blueprint from `render.yaml`). Pass in the database connection strings as environment variables.
3. **Frontend (Vercel):** Connect your GitHub repo to Vercel. Set the Root Directory to `frontend`. Pass in `NEXT_PUBLIC_API_URL` pointing to your deployed backend URL.
