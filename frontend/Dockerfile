# Frontend Dockerfile - build with node, serve with nginx
# Stage 1: build
FROM node:20-alpine as build
WORKDIR /app
COPY package.json package-lock.json* ./
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: nginx
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
# Nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
