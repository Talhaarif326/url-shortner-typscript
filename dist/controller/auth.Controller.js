import catchAsync from "../utils/catchAsync.js";
import UserModel from "../model/userModel.js";
import ApiResponse from "../utils/apiResponse.js";
import AppError from "../utils/appError.js";
import authValidation from "../validation/authValidation.js";
import jwt from 'jsonwebtoken';
const signup = catchAsync(async (req, res) => {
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
        throw new AppError(400, 'fail', 'FATAL: JWT_SECRET environment variable is not defined.');
    }
    const token = jwt.sign({ id: user._id }, jwtSecret);
    res.status(201).json(new ApiResponse(201, 'success', 'User created successfully', {
        name: user.name,
        email: user.email,
        token: token,
    }));
});
export default {
    signup,
};
//# sourceMappingURL=auth.Controller.js.map