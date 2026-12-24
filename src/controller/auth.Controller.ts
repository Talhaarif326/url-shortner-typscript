import type { Request, Response, NextFunction } from 'express';
import catchAsync from '../utils/catchAsync.ts';
import UserModel from '../model/userModel.ts';
import ApiResponse from '../utils/apiResponse.ts';
import AppError from '../utils/appError.ts';
import authValidation from '../validation/authValidation.ts';
import type z from 'zod';
import jwt, { type JwtPayload } from 'jsonwebtoken';

type signupBody = z.infer<typeof authValidation.signupRequestSchema>;
type loginBody = z.infer<typeof authValidation.loginRequestSchema>;

interface CustomAuthPayload extends JwtPayload {
  id: string;
}

const getJwtSigningConfig = () => {
  const jwtSecret = process.env.JWT_SECRET;
  const expiresIn = Number(process.env.JWT_EXPIRES_IN);

  if (!jwtSecret) {
    throw new AppError(
      500,
      'fail',
      'FATAL: JWT_SECRET environment variable is not defined.',
    );
  }

  if (!Number.isSafeInteger(expiresIn) || expiresIn <= 0) {
    throw new AppError(
      500,
      'fail',
      'JWT_EXPIRES_IN must be a positive integer number of seconds.',
    );
  }

  return { jwtSecret, expiresIn };
};

const signup = catchAsync(
  async (req: Request<object, unknown, signupBody>, res: Response) => {
    const { name, email, password } = req.body;

    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      throw new AppError(400, 'fail', 'User with this email already exists');
    }

    const { jwtSecret, expiresIn } = getJwtSigningConfig();

    const user = await UserModel.create({
      name,
      email,
      password,
    });

    if (!user) {
      throw new AppError(400, 'fail', 'The User Could not be Created');
    }

    const token = jwt.sign({ id: user._id }, jwtSecret, { expiresIn });

    res.status(201).json(
      new ApiResponse(201, 'success', 'User created successfully', {
        name: user.name,
        email: user.email,
        token: token,
      }),
    );
  },
);

const login = catchAsync(
  async (req: Request<object, unknown, loginBody>, res: Response) => {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email }).select('+password');

    if (!user) {
      throw new AppError(404, 'fail', 'User not found');
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      throw new AppError(401, 'fail', 'Invalid credentials');
    }

    const { jwtSecret, expiresIn } = getJwtSigningConfig();
    const token = jwt.sign({ id: user._id }, jwtSecret, { expiresIn });

    res.status(200).json(
      new ApiResponse(200, 'success', 'Login successful', {
        name: user.name,
        email: user.email,
        token: token,
      }),
    );
  },
);

const protect = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    let token;
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      throw new AppError(
        401,
        'fail',
        'You are not logged in. Please log in to get access.',
      );
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new AppError(
        400,
        'fail',
        'FATAL:  JWT_SECRET environment variable is not defined.',
      );
    }

    const decoded = jwt.verify(token, jwtSecret) as CustomAuthPayload;

    const currentUser = await UserModel.findById(decoded.id);

    if (!currentUser) {
      throw new AppError(
        401,
        'fail',
        'The user belonging to this token does no longer exist.',
      );
    }

    req.user = currentUser;
    next();
  },
);

export default {
  signup,
  login,
  protect,
};
