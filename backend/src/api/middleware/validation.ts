import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { AppError } from './errorHandler.js';

export function validateBody(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validated = schema.parse(req.body);
      req.body = validated;
      next();
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new AppError(`Validation error: ${error.message}`, 400, 'VALIDATION_ERROR');
      }
      throw new AppError('Validation failed', 400, 'VALIDATION_ERROR');
    }
  };
}

export function validateQuery(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validated = schema.parse(req.query);
      req.query = validated as Record<string, string>;
      next();
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new AppError(`Validation error: ${error.message}`, 400, 'VALIDATION_ERROR');
      }
      throw new AppError('Validation failed', 400, 'VALIDATION_ERROR');
    }
  };
}
