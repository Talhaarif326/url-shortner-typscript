# URL Shortener API

A TypeScript REST API for account signup/login and creating, listing, and redirecting short URLs. It uses Express and MongoDB.

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

## Features

- Sign up and log in with JWT-based authentication.
- Create short links and list links belonging to the authenticated user.
- Redirect a short code to its original URL.
- Validate request bodies with Zod and apply HTTP security middleware, sanitization, and rate limiting.

## Requirements

- Node.js and npm.
- MongoDB, local or hosted.

## Run locally

```bash
git clone https://github.com/Talhaarif326/url-shortner-typscript.git
cd url-shortner-typscript
npm ci
```

Create a `.env` file in the repository root. `.env.example` contains the same variables:

```dotenv
MONGODB_URL=mongodb://127.0.0.1:27017/url-shortener
PORT=8000
ORIGIN=http://localhost:5173
NODE_ENV=development
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=86400
```

Use a private, randomly generated `JWT_SECRET`. `JWT_EXPIRES_IN` is the token lifetime in seconds. `ORIGIN` should be the browser origin allowed by CORS.

Start in watch mode:

```bash
npm run dev
```

The API listens on port `8000` by default and connects to MongoDB before accepting requests.

## API

All API routes are under `/api/v1`.

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/health` | Health check |
| `POST` | `/users/signup` | Create an account |
| `POST` | `/users/login` | Log in and receive a token |
| `POST` | `/urls/shorten` | Create a short URL (Bearer token required) |
| `GET` | `/urls` | List the signed-in user's URLs (Bearer token required) |
| `GET` | `/urls/:shortCode` | Redirect to the original URL |

To shorten a URL, send a JSON body such as:

```json
{
  "originalUrl": "https://example.com/a/long/path"
}
```

Pass the login token as `Authorization: Bearer <token>` when calling protected endpoints.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Compile and run with TypeScript and Node watch mode |
| `npm run build` | Compile TypeScript into `dist/` |
| `npm start` | Run the compiled server |
| `npm test` | Run the Vitest suite |
| `npm run lint` | Lint the project |
| `npm run format:check` | Check formatting |
