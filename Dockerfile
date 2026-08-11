# Build stage
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source and build
COPY . .
RUN npm run build

# Production stage
FROM nginx:stable-alpine

# Default backend URL — matches the backend Dockerfile's port 8001
ENV BACKEND_URL=http://localhost:8001

# Copy the nginx config template (contains ${BACKEND_URL} placeholders)
COPY nginx.conf /etc/nginx/templates/default.conf.template

# Copy the built SPA
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

# At startup, envsubst resolves ${BACKEND_URL} in the template, then nginx starts
CMD ["/bin/sh", "-c", "envsubst '${BACKEND_URL}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]
