# Backend Dockerfile - Node.js
FROM node:20-alpine AS base

WORKDIR /usr/src/app

# Install dependencies
COPY package.json package-lock.json* ./
# Ensure curl is available (used by healthcheck) and build essentials
RUN apk add --no-cache curl
RUN npm ci --production

# Copy source
COPY . .

# Create uploads directory and ensure permissions
RUN mkdir -p uploads && chown -R node:node uploads
USER node

ENV NODE_ENV=production
EXPOSE 4000
CMD ["node", "src/server.js"]
