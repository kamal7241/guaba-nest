import { DomainEvent } from '@shared/domain/events/domain-event.base';
import { Region } from '@shared/domain/enums/region.enum';
import { MedicalRecordId } from '../value-objects/medical-record-id.vo';
import { PatientId } from '../value-objects/patient-id.vo';
import { DoctorId } from '../value-objects/doctor-id.vo';
import { Consultation } from './consultation.entity';
import { MedicalRecordStatus } from '../enums/medical-record-status.enum';
import { MedicalRecordCreatedEvent } from '../events/medical-record-created.event';
import { ConsultationAddedEvent } from '../events/consultation-added.event';
import { InvalidMedicalRecordException } from '../exceptions/invalid-medical-record.exception';
import { InvalidConsultationException } from '../exceptions/invalid-consultation.exception';

export class MedicalRecord {
  private readonly _id: MedicalRecordId;
  private readonly _patientId: PatientId;
  private readonly _doctorId: DoctorId;
  private _consultations: Consultation[];
  private _status: MedicalRecordStatus;
  private readonly _createdAt: Date;
  private _updatedAt: Date;
  private _domainEvents: DomainEvent[];

  constructor(
    id: MedicalRecordId,
    patientId: PatientId,
    doctorId: DoctorId,
    initialConsultation: Consultation
  ) {
    this._id = id;
    this._patientId = patientId;
    this._doctorId = doctorId;
    this._consultations = [initialConsultation];
    this._status = MedicalRecordStatus.ACTIVE;
    this._createdAt = new Date();
    this._updatedAt = new Date();
    this._domainEvents = [];

    this.validate();

    this.addDomainEvent(new MedicalRecordCreatedEvent(
      this._id.getValue(),
      this._patientId.getValue(),
      this._doctorId.getValue(),
      initialConsultation.getType(),
      this.getRegion()
    ));
  }

  private validate(): void {
    if (!this._id) {
      throw new InvalidMedicalRecordException('Medical record ID is required');
    }

    if (!this._patientId) {
      throw new InvalidMedicalRecordException('Patient ID is required');
    }

    if (!this._doctorId) {
      throw new InvalidMedicalRecordException('Doctor ID is required');
    }

    if (this._consultations.length === 0) {
      throw new InvalidMedicalRecordException('Medical record must have at least one consultation');
    }
  }

  addConsultation(consultation: Consultation): void {
    this.validateCanAddConsultation(consultation);
    
    this._consultations.push(consultation);
    this._updatedAt = new Date();

    this.addDomainEvent(new ConsultationAddedEvent(
      this._id.getValue(),
      consultation.getId().getValue(),
      consultation.getType(),
      consultation.getScheduledDate()
    ));
  }

  private validateCanAddConsultation(consultation: Consultation): void {
    if (this._status !== MedicalRecordStatus.ACTIVE) {
      throw new InvalidConsultationException('Cannot add consultation to inactive medical record');
    }

    if (!consultation.isValidForPatient(this._patientId)) {
      throw new InvalidConsultationException('Consultation not valid for this patient');
    }

    // Business rule: Check for overlapping consultations
    const hasOverlap = this._consultations.some(existingConsultation => {
      const existingStart = existingConsultation.getScheduledDate();
      const existingEnd = new Date(existingStart.getTime() + existingConsultation.getDuration() * 60000);
      const newStart = consultation.getScheduledDate();
      const newEnd = new Date(newStart.getTime() + consultation.getDuration() * 60000);

      return (newStart < existingEnd && newEnd > existingStart);
    });

    if (hasOverlap) {
      throw new InvalidConsultationException('Consultation time overlaps with existing consultation');
    }
  }

  archiveRecord(): void {
    if (this._status === MedicalRecordStatus.DELETED) {
      throw new InvalidMedicalRecordException('Cannot archive a deleted medical record');
    }

    this._status = MedicalRecordStatus.ARCHIVED;
    this._updatedAt = new Date();
  }

  reactivateRecord(): void {
    if (this._status === MedicalRecordStatus.DELETED) {
      throw new InvalidMedicalRecordException('Cannot reactivate a deleted medical record');
    }

    this._status = MedicalRecordStatus.ACTIVE;
    this._updatedAt = new Date();
  }

  transferRecord(): void {
    this._status = MedicalRecordStatus.TRANSFERRED;
    this._updatedAt = new Date();
  }

  getRegion(): Region {
    return this._patientId.getRegion();
  }

  getConsultationCount(): number {
    return this._consultations.length;
  }

  getLastConsultation(): Consultation | null {
    if (this._consultations.length === 0) {
      return null;
    }

    return this._consultations
      .sort((a, b) => b.getScheduledDate().getTime() - a.getScheduledDate().getTime())[0];
  }

  getConsultationsByType(type: string): Consultation[] {
    return this._consultations.filter(consultation => consultation.getType() === type);
  }

  private addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }

  getDomainEvents(): DomainEvent[] {
    return [...this._domainEvents];
  }

  clearDomainEvents(): void {
    this._domainEvents = [];
  }

  // Getters
  getId(): MedicalRecordId { return this._id; }
  getPatientId(): PatientId { return this._patientId; }
  getDoctorId(): DoctorId { return this._doctorId; }
  getConsultations(): Consultation[] { return [...this._consultations]; }
  getStatus(): MedicalRecordStatus { return this._status; }
  getCreatedAt(): Date { return this._createdAt; }
  getUpdatedAt(): Date { return this._updatedAt; }
}
