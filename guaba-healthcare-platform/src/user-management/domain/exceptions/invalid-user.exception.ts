import { DomainException } from '@shared/domain/exceptions/domain.exception.base';

export class InvalidUserException extends DomainException {
  readonly code = 'INVALID_USER';
  readonly statusCode = 400;

  constructor(message: string, context?: Record<string, any>) {
    super(message, context);
  }
}
