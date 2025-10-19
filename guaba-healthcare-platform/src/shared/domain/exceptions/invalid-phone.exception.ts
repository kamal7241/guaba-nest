import { DomainException } from './domain.exception.base';

export class InvalidPhoneException extends DomainException {
  readonly code = 'INVALID_PHONE';
  readonly statusCode = 400;

  constructor(message: string, context?: Record<string, any>) {
    super(message, context);
  }
}
