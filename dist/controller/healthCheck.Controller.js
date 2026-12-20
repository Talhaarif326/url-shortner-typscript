import ApiResponse from "../utils/apiResponse.js";
import catchAsync from "../utils/catchAsync.js";
import {} from 'express';
const healthCheck = catchAsync(async (req, res) => {
    res
        .status(200)
        .json(new ApiResponse(200, 'success', 'Health check passed', null));
});
export default { healthCheck };
//# sourceMappingURL=healthCheck.Controller.js.map