FROM node:22-bookworm-slim

WORKDIR /app
COPY package*.json ./

RUN npm ci

COPY ./src ./src
COPY ./tsconfig.json ./tsconfig.json

RUN npm run build -- --rootDir .
ENV NODE_ENV=production
EXPOSE 8000

CMD ["npm", "start"]
