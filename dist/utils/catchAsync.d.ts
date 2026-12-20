import type { Request, Response, NextFunction, RequestHandler } from 'express';
type AsyncFunction<T extends Request = Request> = (req: T, res: Response, next: NextFunction) => Promise<unknown>;
declare const catchAsync: (fn: AsyncFunction) => RequestHandler;
export default catchAsync;
//# sourceMappingURL=catchAsync.d.ts.map