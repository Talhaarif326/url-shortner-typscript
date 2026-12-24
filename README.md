# URL Shortener API

A TypeScript, Express, and MongoDB API for user authentication and URL shortening.

## Requirements

- Node.js and npm
- A MongoDB instance and its connection URI

## Getting started

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   MONGODB_URL=mongodb://127.0.0.1:27017/url-shortener
   PORT=8000
   ORIGIN=http://localhost:5173
   NODE_ENV=development
   JWT_SECRET=replace-with-a-long-random-secret
   JWT_EXPIRES_IN=86400
   ```

   Set `MONGODB_URL` to your MongoDB connection URI, `ORIGIN` to the origin permitted to make cross-origin requests, and `JWT_SECRET` to a strong private signing secret. `PORT` is optional and defaults to `8000`. `JWT_EXPIRES_IN` sets token lifetime in seconds; `86400` is one day.

3. Start the development server:

   ```sh
   npm run dev
   ```

   The server connects to MongoDB before listening. The development command compiles TypeScript and watches for source changes.

## API

The API base path is `/api/v1`.

### Health check

```http
GET /api/v1/health
```

### Sign up

```http
POST /api/v1/users/signup
Content-Type: application/json
```

Request body:

```json
{
  "name": "Taylor",
  "email": "taylor@example.com",
  "password": "example-password",
  "confirmPassword": "example-password"
}
```

The signup request validates the name, email, password length (at least 8 characters), and matching passwords.

### Log in

```http
POST /api/v1/users/login
Content-Type: application/json
```

Request body:

```json
{
  "email": "taylor@example.com",
  "password": "example-password"
}
```

Signup and login responses include an authentication token at `data.token`.

### Create a short URL

```http
POST /api/v1/urls/shorten
Authorization: Bearer <token>
Content-Type: application/json
```

Request body:

```json
{
  "originalUrl": "https://example.com/a/long/path"
}
```

### List your short URLs

```http
GET /api/v1/urls
Authorization: Bearer <token>
```

### Redirect using a short URL

```http
GET /api/v1/urls/:shortCode
```

## Scripts

| Command                | Description                                |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Compile and run the server with watch mode |
| `npm run build`        | Compile TypeScript into `dist/`            |
| `npm start`            | Run the compiled server                    |
| `npm test`             | Run the Vitest test suite                  |
| `npm run lint`         | Lint the project                           |
| `npm run format`       | Format project files with Prettier         |
| `npm run format:check` | Check formatting                           |

Build before starting with `npm start`:

```sh
npm run build
npm start
```
