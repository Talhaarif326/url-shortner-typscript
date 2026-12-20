class AppError extends Error {
  public readonly error: unknown[] = [];

  constructor(
    public readonly statusCode: number,
    message: string,
    error: unknown,
    stack = '',
  ) {
    super(message);
    this.error = [error];
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export default {
  AppError,
};
