import { DomainException } from '@shared/domain/exceptions/domain.exception.base';

export class InvalidMedicalRecordException extends DomainException {
  readonly code = 'INVALID_MEDICAL_RECORD';
  readonly statusCode = 400;

  constructor(message: string, context?: Record<string, any>) {
    super(message, context);
  }
}
