import { DomainException } from '@shared/domain/exceptions/domain.exception.base';

export class InvalidConsultationIdException extends DomainException {
  readonly code = 'INVALID_CONSULTATION_ID';
  readonly statusCode = 400;

  constructor(message: string, context?: Record<string, any>) {
    super(message, context);
  }
}
