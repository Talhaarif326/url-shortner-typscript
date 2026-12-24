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
import authRouter from './routes/auth.routes.ts';
import urlRouter from './routes/url.Routes.ts';
import globalErrorHandle from './utils/errorHandler.ts';
import AppError from './utils/appError.ts';

app.use('/api/v1', healthCheckRouter);
app.use('/api/v1/users', authRouter);
app.use('/api/v1/urls', urlRouter);

app.all('*anything', (req, res, next) => {
  next(new AppError(404, 'fail', 'Route not found'));
});

app.use(globalErrorHandle);

export default app;
