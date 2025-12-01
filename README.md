# SMDA — Smart Medical Diagnosis Assistant ⭐

A full-stack medical imaging platform built for chest x-ray diagnosis using CheXpert datasets. It includes a Vue.js frontend, a Node.js backend with REST APIs and user roles (patient/doctor/admin), a Python Flask-based AI microservice (PyTorch models), and MongoDB persistence. Designed for local development, Docker-based deployment and research experiments.

---

## ✅ Key Features

- Upload and store chest X-ray images
- Lightweight AI microservice for inference (mocked or PyTorch models) via `/predict`
- Role-based access control: `patient`, `doctor`, `admin`
- Reports: create, edit, accept/reject, and dashboard statistics
- Clean separation of frontend (Vite + Vue), backend (Express), and AI service (Flask)
- Development + production-ready Docker setup with `docker-compose`

---

## 🏗️ Architecture Overview

- Frontend: Vue 3 + Vite (static build served via nginx in Docker)
- Backend: Node.js + Express, JWT-based auth, MongoDB for data storage
- AI Service: Flask API that wraps a PyTorch model to provide predictions
- Database: MongoDB (runs in Docker as `mongo:6.0`)
- Local volumes: upload directory + MongoDB data volume

Ports (defaults):
- Frontend: 80
- Backend: 4000
- AI Service: 5001
- MongoDB: 27017

---

## 📦 Prerequisites

- Docker & Docker Compose (recommended: Docker Desktop on Windows)
- Node.js v18+ for local dev (optional if using Docker)
- Python 3.10+ for AI development

---

## 🚀 Quick Start (Docker)

From repository root:

```powershell
# Build and start all services in detached mode
docker-compose up --build -d

# Check containers
docker-compose ps

# View logs
docker-compose logs -f backend
```

Stop and cleanup:

```powershell
docker-compose down
# Remove volumes too (careful: will delete DB data)
docker-compose down -v
```

> Tip: For a quick health check, curl the endpoints:
> - Backend health: `http://localhost:4000/api/health`
> - AI health: `http://localhost:5001/`
> - Frontend: `http://localhost/`

---

## ⚙️ Environment variables

Environment template examples are included at the repository root, `backend/.env.example` and `ai/.env`. Use `backend/.env` and `ai/.env` for overrides.

Important vars:
- `MONGO_URI` — MongoDB connection string (e.g. `mongodb://mongo:27017/medfusion` when using docker-compose)
- `ML_SERVICE_URL` — AI service URL used by backend (e.g. `http://ai:5001/predict`)
- `UPLOADS_DIR` — Backend uploads directory
- `JWT_SECRET` — Secret for signing JWT tokens in backend

---

## 🧪 Running Locally (without Docker)

Backend
```powershell
# Go to back end
cd backend
# Install
npm install
# Create .env from example, then start dev server
cp .env.example .env
npm run dev  # (uses nodemon)
```

Frontend
```powershell
cd frontend
npm install
npm run dev
# or for production build
npm run build
```

AI service
```powershell
cd ai
# Prefer to run in a virtualenv
python -m venv .venv; .\.venv\Scripts\Activate; pip install -r requirements.txt
# run dev Flask instance
python main.py
```

---

## 🔎 API Endpoints (Overview)

All backend endpoints are prefixed by `/api`.

Auth
- POST /api/auth/register — Register new user
- POST /api/auth/login — Login and get JWT

Uploads
- POST /api/upload — Upload a single image (multer). The file is processed and a URL returned.

AI
- POST /api/diagnosis — Run AI diagnosis; backend forwards to AI microservice
  - Example payload: { "imagePath": "uploads/123.png" }

Reports
- POST /api/reports — (patient) Create a new report after image upload
- PATCH /api/reports/:id — (doctor/admin) Update or accept/reject a report
- GET /api/reports/my — (user) Get reports for current user
- GET /api/reports/stats — (doctor/admin) Dashboard statistics

Health
- GET /api/health — Basic service health

> See `backend/src/routes` for more details and controller implementation.

---

## 📁 Project Structure (Top-level)

- `frontend/` — Vue 3 + Vite UI
- `backend/` — Node + Express app; endpoints, auth, models, controllers
- `ai/` — AI Flask microservice and notebooks implementing CheXpert model experiments
- `uploads/` — Uploads saved by backend (mapped as a volume in Docker)
- `docker-compose.yml` — Orchestration for local development with Docker

---

## 🧠 AI microservice

The AI microservice listens at `/predict` endpoint. The current `ai/main.py` returns a mocked response for testing. Replace or augment it with real model inference code using the existing notebooks and training artifacts.

Response example:
```json
{
  "mocked": true,
  "prediction": {"pneumonia": 0.05, "edema": 0.01},
  "imagePath": "uploads/path.png"
}
```

---

## 🧭 Development Notes

- Use the `.env.example` files as templates when running locally.
- Backend logs with `morgan` for quick debugging.
- Rate limiting and basic security (Helmet) applied.
- Backend uses `multer` to temporarily store uploads, and then moves/saves them in `uploads/` for consumption by the AI service.
- Use Compose service names when running inside Docker: `http://ai:5001` for ML, `http://backend:4000` for backend APIs.

---

## ✅ Recommended contributor workflow

1. Fork the repo and create a feature branch: `git checkout -b feat/some-feature`
2. Make changes and commit locally
3. Add tests or a notebook if relevant
4. Open a PR; include concise description and test instructions

---

## 🔒 Licensing & Security

Add a `LICENSE` file to the project root (e.g. MIT or Apache 2.0) to clarify legal terms.

Security
- Never commit secrets (use `.env`) or `server.key`/`server.cert` files for HTTPS to the repo
- Rotate `JWT_SECRET` and appropriately protect user data

---

## 🛠️ Troubleshooting & Tips

- If you get `ECONNREFUSED` from backend to AI microservice, confirm `ML_SERVICE_URL` is correctly pointing to `http://ai:5001/predict` in the backend `.env` or Docker.
- If using Docker on Windows, ensure the Docker Desktop resources and WSL integration are configured correctly to avoid volume permission issues.

---

## ✨ Final notes

This repository contains a research and production-ready base for a medical imaging diagnostic platform. The AI service currently supplies a mocked predictor; replace it with model inference code from the `ai/notebooks` or trained model checkpoints.

If you want, I can:
- Add API documentation (Swagger) to the backend
- Add automated tests
- Add CI/CD with GitHub Actions and a PR checklist

---

Maintained by the project contributors.

---

For more details: check `README_DOCKER.md`, `backend` and `ai/notebooks` directories.
