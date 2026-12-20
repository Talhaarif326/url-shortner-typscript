declare class AppError extends Error {
    readonly statusCode: number;
    readonly error: unknown[];
    constructor(statusCode: number, message: string, error: unknown, stack?: string);
}
declare const _default: {
    AppError: typeof AppError;
};
export default _default;
//# sourceMappingURL=appError.d.ts.map