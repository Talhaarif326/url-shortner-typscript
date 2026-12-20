declare class ApiResponse {
    readonly status: number;
    readonly message: string;
    readonly data?: unknown | undefined;
    constructor(status: number, message: string, data?: unknown | undefined);
}
export default ApiResponse;
//# sourceMappingURL=apiResponse.d.ts.map