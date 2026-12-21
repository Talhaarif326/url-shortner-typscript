# URL Shortener API

A TypeScript, Express, and MongoDB backend. The API currently provides a health check and user signup endpoint.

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
   PORT=3000
   ORIGIN=http://localhost:5173
   NODE_ENV=development
   ```

   Set `MONGODB_URL` to your MongoDB connection URI and `ORIGIN` to the origin permitted to make cross-origin requests. `PORT` is optional and defaults to `3000`.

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

## Scripts

| Command                | Description                                |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Compile and run the server with watch mode |
| `npm run build`        | Compile TypeScript into `dist/`            |
| `npm start`            | Run the compiled server                    |
| `npm run lint`         | Lint the project                           |
| `npm run format`       | Format project files with Prettier         |
| `npm run format:check` | Check formatting                           |

Build before starting with `npm start`:

```sh
npm run build
npm start
```
