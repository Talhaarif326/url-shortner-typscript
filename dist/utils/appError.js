class AppError extends Error {
    statusCode;
    error = [];
    constructor(statusCode, message, error, stack = '') {
        super(message);
        this.statusCode = statusCode;
        this.error = [error];
        if (stack) {
            this.stack = stack;
        }
        else {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}
export default {
    AppError,
};
//# sourceMappingURL=appError.js.map