declare class ApiResponse {
    readonly statusCode: number;
    readonly status: string;
    readonly message: string;
    readonly data?: unknown | undefined;
    constructor(statusCode: number, status: string, message: string, data?: unknown | undefined);
}
export default ApiResponse;
//# sourceMappingURL=apiResponse.d.ts.map