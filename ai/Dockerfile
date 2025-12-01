# AI Dockerfile - Python
FROM python:3.11-slim

# Create app directory
WORKDIR /usr/src/app

# Install dependencies
COPY requirements.txt ./
RUN apt-get update && apt-get install -y build-essential ffmpeg libgl1 libsm6 libxrender1 curl && rm -rf /var/lib/apt/lists/*
RUN pip install --no-cache-dir -r requirements.txt

# Copy source
COPY . .

# Create uploads dir (ai may need read access if accessing files)
RUN mkdir -p /usr/src/app/uploads

ENV FLASK_APP=main.py
ENV FLASK_RUN_HOST=0.0.0.0
ENV FLASK_RUN_PORT=5001

EXPOSE 5001
# Use gunicorn for production; worker using gthread or uvicorn if needed
CMD ["gunicorn", "-b", "0.0.0.0:5001", "main:app", "--workers", "2", "--threads", "4"]
