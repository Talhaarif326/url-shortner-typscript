class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly status: string,
    message: string,
  ) {
    super(message);

    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;
