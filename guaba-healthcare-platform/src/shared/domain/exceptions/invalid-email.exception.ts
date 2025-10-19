import { DomainException } from './domain.exception.base';

export class InvalidEmailException extends DomainException {
  readonly code = 'INVALID_EMAIL';
  readonly statusCode = 400;

  constructor(message: string, context?: Record<string, any>) {
    super(message, context);
  }
}
