import { DomainException } from '@shared/domain/exceptions/domain.exception.base';

export class InvalidVendorIdException extends DomainException {
  readonly code = 'INVALID_VENDOR_ID';
  readonly statusCode = 400;

  constructor(message: string, context?: Record<string, any>) {
    super(message, context);
  }
}
