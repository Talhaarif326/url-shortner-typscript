import type { Request, Response, NextFunction, RequestHandler } from 'express';

type AsyncFunction<T extends Request = Request> = (
  req: T,
  res: Response,
  next: NextFunction,
) => Promise<unknown>;

const catchAsync = <T extends Request = Request>(
  fn: AsyncFunction<T>,
): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    return fn(req as T, res, next).catch(next);
  };
};

export default catchAsync;
