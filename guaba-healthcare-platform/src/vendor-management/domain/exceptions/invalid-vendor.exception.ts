import { DomainException } from '@shared/domain/exceptions/domain.exception.base';

export class InvalidVendorException extends DomainException {
  readonly code = 'INVALID_VENDOR';
  readonly statusCode = 400;

  constructor(message: string, context?: Record<string, any>) {
    super(message, context);
  }
}
