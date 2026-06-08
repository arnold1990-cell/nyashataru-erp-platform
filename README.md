# QualiSure AI

Verify Before You Study

QualiSure AI is being rebuilt as a global AI-powered foundation for education verification workflows. This repository currently contains only the clean starter foundation, not the full verification product.

## Stack

- Backend: Spring Boot, Java 21, Maven
- Frontend: React, Vite, TypeScript
- AI service: Python, FastAPI
- Database: PostgreSQL
- Future-ready infrastructure: pgvector, Redis, automation integrations

## Project Structure

```text
.
├── backend/
├── frontend/
├── ai-service/
├── database/
├── docs/
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Configuration

Copy `.env.example` to `.env` for local Docker runs and set local-only values.

```env
DB_URL=jdbc:postgresql://postgres:5432/qualisure_db
QUALISURE_DB_USERNAME=postgres
QUALISURE_DB_PASSWORD=replace_with_a_local_password
BACKEND_PORT=8080
FRONTEND_PORT=5173
AI_SERVICE_PORT=8000
```

Do not commit `.env` or real credentials.

Docker passes `QUALISURE_DB_USERNAME` and `QUALISURE_DB_PASSWORD` into the containers as `DB_USERNAME` and `DB_PASSWORD`.

## Local Commands

Backend:

```powershell
cd backend
mvn spring-boot:run
```

Frontend:

```powershell
cd frontend
npm install
npm run dev
```

AI service:

```powershell
cd ai-service
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Docker:

```powershell
docker compose up --build
```

## Health Checks

- Backend: `GET http://localhost:8080/api/health`
- AI service: `GET http://localhost:8000/health`
