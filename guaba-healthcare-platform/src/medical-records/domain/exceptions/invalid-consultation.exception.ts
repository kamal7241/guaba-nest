import { DomainException } from '@shared/domain/exceptions/domain.exception.base';

export class InvalidConsultationException extends DomainException {
  readonly code = 'INVALID_CONSULTATION';
  readonly statusCode = 400;

  constructor(message: string, context?: Record<string, any>) {
    super(message, context);
  }
}
