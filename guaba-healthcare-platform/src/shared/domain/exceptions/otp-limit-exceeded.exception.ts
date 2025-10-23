import { DomainException } from './domain.exception.base';

export class OtpLimitExceededException extends DomainException {
  readonly code = 'OTP_LIMIT_EXCEEDED';
  readonly statusCode = 429;

  constructor(message: string = 'OTP limit exceeded', context?: Record<string, any>) {
    super(message, context);
  }
}

