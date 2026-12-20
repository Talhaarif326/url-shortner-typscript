import ApiResponse from "./apiResponse.js";
const sendDevelopmentError = (err, res) => {
    res
        .status(err.statusCode)
        .json(new ApiResponse(err.statusCode, err.status, err.message, null));
};
const sendProdError = (err, res) => {
    res
        .status(500)
        .json(new ApiResponse(500, 'fail', 'Something Went Wrong', null));
};
const handleDbError = (err, res) => {
    res
        .status(err.statusCode)
        .json(new ApiResponse(err.statusCode, 'fail', err.message, null));
};
const globalErrorHandle = (err, req, res, next) => {
    void next;
    err.statusCode = err.statusCode || 500;
    err.message = err.message || 'error';
    if (process.env.NODE_ENV === 'development') {
        sendDevelopmentError(err, res);
    }
    else {
        if (err.name === 'MongooseError') {
            handleDbError(err, res);
        }
        sendProdError(err, res);
    }
};
export default globalErrorHandle;
//# sourceMappingURL=errorHandler.js.map