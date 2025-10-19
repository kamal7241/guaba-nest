import { DomainException } from '@shared/domain/exceptions/domain.exception.base';

export class InvalidOrderItemException extends DomainException {
  readonly code = 'INVALID_ORDER_ITEM';
  readonly statusCode = 400;

  constructor(message: string, context?: Record<string, any>) {
    super(message, context);
  }
}
