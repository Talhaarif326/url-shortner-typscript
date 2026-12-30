FROM node:22-bookworm-slim AS builder

WORKDIR /app
COPY package*.json ./

RUN npm ci

COPY ./src ./src
COPY ./tsconfig.json ./tsconfig.json

RUN npm run build -- --rootDir .
RUN npm prune --omit=dev



FROM node:22-bookworm-slim

WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules



EXPOSE 8000

CMD ["npm", "start"]