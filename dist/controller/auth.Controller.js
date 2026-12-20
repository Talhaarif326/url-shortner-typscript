import catchAsync from "../utils/catchAsync.js";
import UserModel from "../model/userModel.js";
import ApiResponse from "../utils/apiResponse.js";
import AppError from "../utils/appError.js";
const signup = catchAsync(async (req, res) => {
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
//# sourceMappingURL=auth.Controller.js.map