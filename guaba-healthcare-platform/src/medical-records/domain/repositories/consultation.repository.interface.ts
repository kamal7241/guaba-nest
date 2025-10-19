import { Consultation } from '../entities/consultation.entity';
import { ConsultationId } from '../value-objects/consultation-id.vo';
import { MedicalRecordId } from '../value-objects/medical-record-id.vo';
import { DoctorId } from '../value-objects/doctor-id.vo';
import { ConsultationType } from '../enums/consultation-type.enum';

export const CONSULTATION_REPOSITORY = Symbol('ConsultationRepository');

export interface ConsultationRepository {
  save(consultation: Consultation): Promise<void>;
  findById(id: ConsultationId): Promise<Consultation | null>;
  findByMedicalRecordId(medicalRecordId: MedicalRecordId): Promise<Consultation[]>;
  findByDoctorId(doctorId: DoctorId): Promise<Consultation[]>;
  findByDateRange(startDate: Date, endDate: Date): Promise<Consultation[]>;
  findByType(type: ConsultationType): Promise<Consultation[]>;
  findScheduledConsultations(doctorId: DoctorId, date: Date): Promise<Consultation[]>;
  exists(id: ConsultationId): Promise<boolean>;
  delete(id: ConsultationId): Promise<void>;
  count(): Promise<number>;
  countByType(type: ConsultationType): Promise<number>;
  countByDoctorId(doctorId: DoctorId): Promise<number>;
}