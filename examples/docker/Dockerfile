# Dockerfile syntax preview for theme version 1.0.0.
ARG NODE_VERSION=22
FROM node:${NODE_VERSION}-alpine AS preview

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "src/index.js"]
