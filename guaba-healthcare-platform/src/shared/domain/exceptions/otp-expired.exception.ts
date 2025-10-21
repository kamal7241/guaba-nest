import { DomainException } from './domain.exception.base';

export class OtpExpiredException extends DomainException {
  readonly code = 'OTP_EXPIRED';
  readonly statusCode = 400;

  constructor(message: string = 'OTP has expired', context?: Record<string, any>) {
    super(message, context);
  }
}

