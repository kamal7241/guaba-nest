import { v4 as uuidv4 } from 'uuid';
import { InvalidConsultationIdException } from '../exceptions/invalid-consultation-id.exception';

export class ConsultationId {
  private readonly value: string;

  constructor(value: string) {
    this.validate(value);
    this.value = value;
  }

  private validate(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new InvalidConsultationIdException('Consultation ID cannot be empty');
    }

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(value)) {
      throw new InvalidConsultationIdException(`Invalid consultation ID format: ${value}`);
    }
  }

  getValue(): string {
    return this.value;
  }

  equals(other: ConsultationId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }

  static generate(): ConsultationId {
    return new ConsultationId(uuidv4());
  }
}
