# Docker setup for SMDA (Backend, AI, Frontend)

This repo contains three components: backend (Node.js), AI (Python/Flask), and frontend (Vite). The following Dockerfiles and a docker-compose.yml allow you to build and run all services locally.

## Prerequisites
- Docker and Docker Compose installed
- On Windows use Docker Desktop or appropriate tools

## Build and run
From the repo root, run:

```powershell
# build and start in detached mode
docker-compose up --build -d

# check services
docker-compose ps

# view logs for a service
docker-compose logs -f backend
```

## Services and ports
- MongoDB: 27017 (mapped to host)
- Backend: 4000 (mapped to host)
- AI: 5001 (mapped to host)
- Frontend: 80 (mapped to host)

## Volumes
- `./backend/uploads` (host) mapped to `/usr/src/app/uploads` in the backend container
- `./ai/uploads` (host) mapped similarly
- MongoDB data is stored in a Docker named volume `mongo_data`
 
## Environment variables
The backend reads config from a `backend/.env` file and the AI service from `ai/.env`. These files are read by docker-compose using the `env_file` setting. Ensure you set `MONGO_URI` to `mongodb://mongo:27017/medfusion` and `ML_SERVICE_URL` to `http://ai:5001/predict` if you're running via docker-compose.

## Notes
- Backend reads `MONGO_URI` from environment variables; we set it to `mongodb://mongo:27017/medfusion` in the compose file.
- The frontend `nginx.conf` proxies `/api/*` requests to `http://backend:4000` within the Docker network; update if you use a different API path.
- If you prefer the frontend to run in dev mode (vite), adjust the `frontend/docker-compose` service instead of building it with nginx.

## Stopping and cleaning up
```powershell
# stop and remove containers
docker-compose down

# remove data volumes if necessary
docker-compose down -v
```
