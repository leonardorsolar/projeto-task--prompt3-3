import { Request, Response, NextFunction } from 'express';
import { ApplicationException } from '../errors/AppError';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error(`[Error] ${err.message}`, err.stack);

  if (err instanceof ApplicationException) {
    res.status(err.statusCode).json(err.toJSON());
    return;
  }

  res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Erro interno do servidor',
      details: err.message,
      timestamp: new Date().toISOString(),
      path: req.path,
    },
  });
};
