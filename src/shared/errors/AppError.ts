export abstract class ApplicationException extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details: string;
  public readonly timestamp: string;
  public readonly path: string;

  constructor(
    message: string,
    statusCode: number,
    code: string,
    details: string,
    path: string
  ) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.timestamp = new Date().toISOString();
    this.path = path;
    Error.captureStackTrace(this, this.constructor);
  }

  public toJSON() {
    return {
      error: {
        code: this.code,
        message: this.message,
        details: this.details,
        timestamp: this.timestamp,
        path: this.path,
      },
    };
  }
}

export class DomainException extends ApplicationException {
  constructor(
    message: string,
    code: string,
    details: string,
    path: string
  ) {
    super(message, 400, code, details, path);
  }
}

export class InvalidDataException extends DomainException {
  constructor(field: string, path: string) {
    const message = `${field} é obrigatório`;
    const details = `O campo ${field} não foi informado`;
    super(message, 'VALIDATION_ERROR', details, path);
  }
}

export class InfrastructureException extends ApplicationException {
  constructor(
    message: string,
    code: string,
    details: string,
    path: string
  ) {
    super(message, 500, code, details, path);
  }
}

export class DatabaseException extends InfrastructureException {
  constructor(operation: string, path: string, originalError?: Error) {
    const message = `Erro ao ${operation} no banco de dados`;
    const details = originalError?.message || 'Erro desconhecido';
    super(message, 'DATABASE_ERROR', details, path);
  }
}
