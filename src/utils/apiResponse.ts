class ApiResponse {
  constructor(
    public readonly status: number,
    public readonly message: string,
    public readonly data?: unknown,
  ) {}
}

export default ApiResponse;
