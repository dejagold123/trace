import { Express, NextFunction, Request, Response } from 'express';
import logger from '../../utils/logger.js';

interface ApiError extends Error {
  status?: number;
  code?: string;
}

export class AppError extends Error implements ApiError {
  status: number;
  code: string;

  constructor(message: string, status: number = 500, code: string = 'INTERNAL_ERROR') {
    super(message);
    this.status = status;
    this.code = code;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export function errorHandler(
  err: ApiError,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const status = err.status || 500;
  const code = err.code || 'INTERNAL_ERROR';
  const message = err.message || 'Internal server error';

  logger.error(
    {
      status,
      code,
      message,
      url: req.url,
      method: req.method,
      stack: err.stack,
    },
    'API Error'
  );

  res.status(status).json({
    success: false,
    error: {
      code,
      message,
    },
  });
}

export function setupErrorHandling(app: Express): void {
  // 404 handler
  app.use((req: Request, res: Response) => {
    res.status(404).json({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: 'Route not found',
      },
    });
  });

  // Error handler (must be last)
  app.use(errorHandler);
}
