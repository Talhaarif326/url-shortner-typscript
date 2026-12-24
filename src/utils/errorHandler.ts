import type {
  Request,
  Response,
  ErrorRequestHandler,
  NextFunction,
} from 'express';
import ApiResponse from './apiResponse.ts';

interface AppErrorType extends Error {
  statusCode: number;
  status: string;
  message: string;
  code: string;
}

const sendDevelopmentError = (err: AppErrorType, res: Response) => {
  res
    .status(err.statusCode)
    .json(new ApiResponse(err.statusCode, err.status, err.message, null));
};

const sendProdError = (err: AppErrorType, res: Response) => {
  res
    .status(500)
    .json(new ApiResponse(500, 'fail', 'Something Went Wrong', null));
};

const handleDbError = (err: AppErrorType, res: Response) => {
  res
    .status(err.statusCode)
    .json(new ApiResponse(err.statusCode, 'fail', err.message, null));
};

const globalErrorHandle: ErrorRequestHandler = (
  err: AppErrorType,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  void next;
  err.statusCode = err.statusCode || 500;
  err.message = err.message || 'error';

  if (process.env.NODE_ENV === 'development') {
    return sendDevelopmentError(err, res);
  } else {
    if (err.code === 'E11000') {
      return handleDbError(err, res);
    }
    return sendProdError(err, res);
  }
};

export default globalErrorHandle;
