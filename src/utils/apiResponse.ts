class ApiResponse {
  constructor(
    public readonly statusCode: number,
    public readonly status: string,
    public readonly message: string,
    public readonly data?: unknown,
  ) {}
}

export default ApiResponse;
