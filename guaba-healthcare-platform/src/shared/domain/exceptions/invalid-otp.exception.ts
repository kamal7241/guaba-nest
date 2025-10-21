import { DomainException } from './domain.exception.base';

export class InvalidOtpException extends DomainException {
  readonly code = 'INVALID_OTP';
  readonly statusCode = 400;

  constructor(message: string = 'Invalid OTP', context?: Record<string, any>) {
    super(message, context);
  }
}

