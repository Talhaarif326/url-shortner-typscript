FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY ./src ./src
COPY ./tsconfig.json ./tsconfig.json

RUN npm run build -- --rootDir .
RUN npm prune --omit=dev && npm cache clean --force




FROM node:22-alpine

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app


ENV NODE_ENV=production

COPY --chown=appuser:appgroup package*.json ./
COPY --from=builder --chown=appuser:appgroup /app/dist ./dist
COPY --from=builder --chown=appuser:appgroup /app/node_modules ./node_modules


USER appuser

EXPOSE 8000

CMD ["npm", "start"]