import type {
  Request,
  Response,
  ErrorRequestHandler,
  NextFunction,
} from 'express';
import ApiResponse from './apiResponse.ts';

interface AppErrorType extends Error {
  statusCode?: number;
  status?: string;
  code?: string | number;
  keyPattern?: Record<string, unknown>;
}

const sendDevelopmentError = (err: AppErrorType, res: Response) => {
  const statusCode = err.statusCode ?? 500;
  res
    .status(statusCode)
    .json(new ApiResponse(statusCode, err.status ?? 'fail', err.message, null));
};

const sendProdError = (err: AppErrorType, res: Response) => {
  res
    .status(500)
    .json(new ApiResponse(500, 'fail', 'Something Went Wrong', null));
};

const handleDuplicateKeyError = (err: AppErrorType, res: Response) => {
  const message = err.keyPattern?.email
    ? 'A user with this email already exists'
    : 'A record with this value already exists';

  res.status(409).json(new ApiResponse(409, 'fail', message, null));
};

const sendClientError = (err: AppErrorType, res: Response) => {
  const statusCode = err.statusCode ?? 500;
  res
    .status(statusCode)
    .json(new ApiResponse(statusCode, err.status ?? 'fail', err.message, null));
};

const globalErrorHandle: ErrorRequestHandler = (
  err: AppErrorType,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  void next;
  err.statusCode = err.statusCode ?? 500;
  err.message = err.message || 'error';

  if (err.code === 11000 || err.code === '11000' || err.code === 'E11000') {
    return handleDuplicateKeyError(err, res);
  }

  if (
    err.name === 'JsonWebTokenError' ||
    err.name === 'TokenExpiredError' ||
    err.name === 'NotBeforeError'
  ) {
    return res
      .status(401)
      .json(
        new ApiResponse(
          401,
          'fail',
          'Invalid or expired authentication token',
          null,
        ),
      );
  }

  if (process.env.NODE_ENV === 'development') {
    return sendDevelopmentError(err, res);
  }

  if (err.statusCode >= 400 && err.statusCode < 500) {
    return sendClientError(err, res);
  }

  return sendProdError(err, res);
};

export default globalErrorHandle;
