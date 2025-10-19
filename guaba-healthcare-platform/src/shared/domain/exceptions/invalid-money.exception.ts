import { DomainException } from './domain.exception.base';

export class InvalidMoneyException extends DomainException {
  readonly code = 'INVALID_MONEY';
  readonly statusCode = 400;

  constructor(message: string, context?: Record<string, any>) {
    super(message, context);
  }
}
