import { v4 as uuidv4 } from 'uuid';
import { InvalidDoctorIdException } from '../exceptions/invalid-doctor-id.exception';

export class DoctorId {
  private readonly value: string;

  constructor(value: string) {
    this.validate(value);
    this.value = value;
  }

  private validate(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new InvalidDoctorIdException('Doctor ID cannot be empty');
    }

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(value)) {
      throw new InvalidDoctorIdException(`Invalid doctor ID format: ${value}`);
    }
  }

  getValue(): string {
    return this.value;
  }

  equals(other: DoctorId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }

  static generate(): DoctorId {
    return new DoctorId(uuidv4());
  }
}
