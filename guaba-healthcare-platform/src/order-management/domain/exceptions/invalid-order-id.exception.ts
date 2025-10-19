import { DomainException } from '@shared/domain/exceptions/domain.exception.base';

export class InvalidOrderIdException extends DomainException {
  readonly code = 'INVALID_ORDER_ID';
  readonly statusCode = 400;

  constructor(message: string, context?: Record<string, any>) {
    super(message, context);
  }
}
