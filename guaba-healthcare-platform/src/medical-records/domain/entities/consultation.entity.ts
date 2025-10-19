import { Money } from '@shared/domain/value-objects/money.vo';
import { ConsultationId } from '../value-objects/consultation-id.vo';
import { ConsultationType } from '../enums/consultation-type.enum';
import { PatientId } from '../value-objects/patient-id.vo';
import { InvalidConsultationException } from '../exceptions/invalid-consultation.exception';

export interface Diagnosis {
  code: string;
  description: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  notes?: string;
}

export interface Prescription {
  medicationName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

export class Consultation {
  private readonly _id: ConsultationId;
  private readonly _type: ConsultationType;
  private readonly _scheduledDate: Date;
  private readonly _duration: number; // in minutes
  private readonly _notes: string;
  private readonly _diagnosis: Diagnosis[];
  private readonly _prescriptions: Prescription[];
  private readonly _fees: Money;
  private _actualStartTime?: Date;
  private _actualEndTime?: Date;
  private _status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

  constructor(
    id: ConsultationId,
    type: ConsultationType,
    scheduledDate: Date,
    duration: number,
    notes: string,
    fees: Money
  ) {
    this._id = id;
    this._type = type;
    this._scheduledDate = scheduledDate;
    this._duration = duration;
    this._notes = notes;
    this._fees = fees;
    this._diagnosis = [];
    this._prescriptions = [];
    this._status = 'SCHEDULED';

    this.validate();
  }

  private validate(): void {
    if (this._scheduledDate < new Date()) {
      throw new InvalidConsultationException('Consultation date cannot be in the past');
    }

    if (this._duration <= 0 || this._duration > 480) { // Max 8 hours
      throw new InvalidConsultationException('Duration must be between 1 and 480 minutes');
    }

    if (this._notes.length > 5000) {
      throw new InvalidConsultationException('Notes cannot exceed 5000 characters');
    }
  }

  addDiagnosis(diagnosis: Diagnosis): void {
    if (this._status !== 'IN_PROGRESS' && this._status !== 'COMPLETED') {
      throw new InvalidConsultationException('Can only add diagnosis during or after consultation');
    }

    if (!diagnosis.code || !diagnosis.description) {
      throw new InvalidConsultationException('Diagnosis must have code and description');
    }

    this._diagnosis.push(diagnosis);
  }

  addPrescription(prescription: Prescription): void {
    if (this._status !== 'IN_PROGRESS' && this._status !== 'COMPLETED') {
      throw new InvalidConsultationException('Can only add prescription during or after consultation');
    }

    if (!prescription.medicationName || !prescription.dosage || !prescription.frequency) {
      throw new InvalidConsultationException('Prescription must have medication name, dosage, and frequency');
    }

    this._prescriptions.push(prescription);
  }

  startConsultation(): void {
    if (this._status !== 'SCHEDULED') {
      throw new InvalidConsultationException('Can only start a scheduled consultation');
    }

    this._actualStartTime = new Date();
    this._status = 'IN_PROGRESS';
  }

  completeConsultation(): void {
    if (this._status !== 'IN_PROGRESS') {
      throw new InvalidConsultationException('Can only complete a consultation that is in progress');
    }

    this._actualEndTime = new Date();
    this._status = 'COMPLETED';
  }

  cancelConsultation(): void {
    if (this._status === 'COMPLETED') {
      throw new InvalidConsultationException('Cannot cancel a completed consultation');
    }

    this._status = 'CANCELLED';
  }

  isValidForPatient(patientId: PatientId): boolean {
    // Business rule: Basic validation - can be extended with more complex rules
    return patientId !== null && patientId !== undefined;
  }

  getActualDuration(): number | null {
    if (!this._actualStartTime || !this._actualEndTime) {
      return null;
    }

    return Math.floor((this._actualEndTime.getTime() - this._actualStartTime.getTime()) / (1000 * 60));
  }

  // Getters
  getId(): ConsultationId { return this._id; }
  getType(): ConsultationType { return this._type; }
  getScheduledDate(): Date { return this._scheduledDate; }
  getDuration(): number { return this._duration; }
  getNotes(): string { return this._notes; }
  getFees(): Money { return this._fees; }
  getDiagnosis(): Diagnosis[] { return [...this._diagnosis]; }
  getPrescriptions(): Prescription[] { return [...this._prescriptions]; }
  getActualStartTime(): Date | undefined { return this._actualStartTime; }
  getActualEndTime(): Date | undefined { return this._actualEndTime; }
  getStatus(): string { return this._status; }
}
