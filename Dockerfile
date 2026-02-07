# Single image: builds frontend, then runs backend that serves frontend/dist in production.

FROM node:24-alpine AS build
WORKDIR /app

# Root deps (concurrently)
COPY package.json ./
RUN npm install

# Frontend deps
COPY frontend/package.json ./frontend/package.json
RUN cd frontend && npm install

# Backend deps
COPY backend/package.json ./backend/package.json
RUN cd backend && npm install

# Source
COPY . .

# Build frontend
RUN npm run build

FROM node:24-alpine
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV SERVE_FRONTEND=true

COPY --from=build /app /app

EXPOSE 3000
CMD ["node", "backend/index.js"]
