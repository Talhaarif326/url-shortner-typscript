import ApiResponse from '../utils/apiResponse.ts';
import catchAsync from '../utils/catchAsync.ts';
import { type Request, type Response } from 'express';

const healthCheck = catchAsync(async (req: Request, res: Response) => {
  res
    .status(200)
    .json(new ApiResponse(200, 'success', 'Health check passed', null));
});
export default { healthCheck };
