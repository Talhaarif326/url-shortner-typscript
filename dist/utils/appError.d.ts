declare class AppError extends Error {
    readonly statusCode: number;
    readonly status: string;
    constructor(statusCode: number, status: string, message: string);
}
export default AppError;
//# sourceMappingURL=appError.d.ts.map