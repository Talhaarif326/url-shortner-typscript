import type { Request, Response } from 'express';
import catchAsync from '../utils/catchAsync.ts';
import UserModel from '../model/userModel.ts';
import ApiResponse from '../utils/apiResponse.ts';
import AppError from '../utils/appError.ts';

const signup = catchAsync(async (req: Request, res: Response) => {
  const { name, email, password, confirmPassword } = req.body;

  const existingUser = await UserModel.findOne({ email });

  if (existingUser) {
    throw new AppError(400, 'fail', 'User with this email already exists');
  }

  const user = await UserModel.create({
    name,
    email,
    password,
    confirmPassword,
  });

  res
    .status(201)
    .json(new ApiResponse(201, 'success', 'User created successfully', user));
});

export default {
  signup,
};
