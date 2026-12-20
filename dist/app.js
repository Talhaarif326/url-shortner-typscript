import 'dotenv/config';
import express, {} from 'express';
import cors from 'cors';
const app = express();
app.use(cors({
    origin: process.env.ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());
import healthCheckRouter from "./routes/healthCheck.route.js";
import authRouter from "./routes/auth.routes.js";
import globalErrorHandle from "./utils/errorHandler.js";
import AppError from "./utils/appError.js";
app.use('/api/v1', healthCheckRouter);
app.use('/api/v1/users', authRouter);
app.all('*anything', (req, res, next) => {
    next(new AppError(404, 'fail', 'Route not found'));
});
app.use(globalErrorHandle);
export default app;
//# sourceMappingURL=app.js.map