import { DomainException } from '@shared/domain/exceptions/domain.exception.base';

export class InvalidMedicalRecordIdException extends DomainException {
  readonly code = 'INVALID_MEDICAL_RECORD_ID';
  readonly statusCode = 400;

  constructor(message: string, context?: Record<string, any>) {
    super(message, context);
  }
}
