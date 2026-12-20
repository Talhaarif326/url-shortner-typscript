import type { z } from 'zod';
import AppError from '../utils/appError.ts';
import type { Request, Response, NextFunction } from 'express';

// The route supplies its Zod schema once; Express runs the returned middleware per request.
const validateBody =
  (schema: z.ZodType) => (req: Request, res: Response, next: NextFunction) => {
    const validationResult = schema.safeParse(req.body);
    // Stop before the controller and pass all schema issues to the error handler as one 400.
    if (validationResult.error) {
      const message = validationResult.error.issues
        .map((issue) => issue.message)
        .join(', ');
      return next(new AppError(400, 'fail', message));
    }
    // Downstream handlers see Zod's parsed fields, including any defaults or transformations.
    req.body = validationResult.data;
    next();
  };

export default validateBody;
