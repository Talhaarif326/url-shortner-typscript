import 'dotenv/config';

import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { xss } from 'express-xss-sanitizer';
import hpp from 'hpp';
import morgan from 'morgan';

import express, { type Express } from 'express';
import cors from 'cors';

const app: Express = express();
app.use(morgan('dev'));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: new ApiResponse(
      429,
      'fail',
      'Too many requests from this IP, please try again later.',
    ),
  }),
);
app.use(helmet());
app.use(xss());
app.use(hpp());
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
import ApiResponse from './utils/apiResponse.ts';

app.use('/api/v1', healthCheckRouter);
app.use('/api/v1/users', authRouter);
app.use('/api/v1/urls', urlRouter);

app.get('/', (req, res) => {
  res
    .status(200)
    .json({ status: 'ok', message: 'URL Shortener API is running' });
});

app.all('*anything', (req, res, next) => {
  next(new AppError(404, 'fail', 'Route not found'));
});

app.use(globalErrorHandle);

export default app;
