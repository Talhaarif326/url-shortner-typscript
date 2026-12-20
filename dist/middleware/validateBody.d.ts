import type { z } from 'zod';
import type { Request, Response, NextFunction } from 'express';
declare const validateBody: (schema: z.ZodType) => (req: Request, res: Response, next: NextFunction) => void;
export default validateBody;
//# sourceMappingURL=validateBody.d.ts.map