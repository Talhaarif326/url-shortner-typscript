import type { Request, Response } from 'express';
import catchAsync from '../utils/catchAsync.ts';
import UserModel from '../model/userModel.ts';
import ApiResponse from '../utils/apiResponse.ts';
import AppError from '../utils/appError.ts';
import authValidation from '../validation/authValidation.ts';
import type z from 'zod';
import jwt from 'jsonwebtoken';

type signupBody = z.infer<typeof authValidation.signupRequestSchema>;

const signup = catchAsync(
  async (req: Request<object, unknown, signupBody>, res: Response) => {
    const { name, email, password } = req.body;

    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      throw new AppError(400, 'fail', 'User with this email already exists');
    }

    const user = await UserModel.create({
      name,
      email,
      password,
    });

    if (!user) {
      throw new AppError(400, 'fail', 'The User Could not be Created');
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new AppError(
        400,
        'fail',
        'FATAL: JWT_SECRET environment variable is not defined.',
      );
    }
    const token = jwt.sign({ id: user._id }, jwtSecret);

    res.status(201).json(
      new ApiResponse(201, 'success', 'User created successfully', {
        name: user.name,
        email: user.email,
        token: token,
      }),
    );
  },
);

export default {
  signup,
};
