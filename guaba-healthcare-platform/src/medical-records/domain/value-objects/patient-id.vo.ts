import { v4 as uuidv4 } from 'uuid';
import { Region } from '@shared/domain/enums/region.enum';
import { InvalidPatientIdException } from '../exceptions/invalid-patient-id.exception';

export class PatientId {
  private readonly value: string;
  private readonly region: Region;

  constructor(value: string, region: Region) {
    this.validate(value, region);
    this.value = value;
    this.region = region;
  }

  private validate(value: string, region: Region): void {
    if (!value || value.trim().length === 0) {
      throw new InvalidPatientIdException('Patient ID cannot be empty');
    }

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(value)) {
      throw new InvalidPatientIdException(`Invalid patient ID format: ${value}`);
    }

    if (!Object.values(Region).includes(region)) {
      throw new InvalidPatientIdException(`Invalid region for patient: ${region}`);
    }
  }

  getValue(): string {
    return this.value;
  }

  getRegion(): Region {
    return this.region;
  }

  equals(other: PatientId): boolean {
    return this.value === other.value && this.region === other.region;
  }

  toString(): string {
    return `${this.value}@${this.region}`;
  }

  static generate(region: Region): PatientId {
    return new PatientId(uuidv4(), region);
  }
}
