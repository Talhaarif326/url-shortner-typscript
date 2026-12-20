import 'dotenv/config';

import express, { type Express } from 'express';
import cors from 'cors';

const app: Express = express();
app.use(
  cors({
    origin: process.env.ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);
app.use(express.json());

import healthCheckRouter from './routes/healthCheck.route.ts';

app.use('/api/v1', healthCheckRouter);
app.use('/api/v1/users');

export default app;
