import type { Request, Response, NextFunction, RequestHandler } from 'express';
type AsyncFunction<T extends Request = Request> = (req: T, res: Response, next: NextFunction) => Promise<unknown>;
declare const _default: {
    catchAsync: (fn: AsyncFunction) => RequestHandler;
};
export default _default;
//# sourceMappingURL=catchAsync.d.ts.map