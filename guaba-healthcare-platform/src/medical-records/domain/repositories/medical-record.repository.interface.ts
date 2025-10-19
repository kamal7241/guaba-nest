import { MedicalRecord } from '../entities/medical-record.entity';
import { MedicalRecordId } from '../value-objects/medical-record-id.vo';
import { PatientId } from '../value-objects/patient-id.vo';
import { DoctorId } from '../value-objects/doctor-id.vo';
import { Region } from '@shared/domain/enums/region.enum';

export const MEDICAL_RECORD_REPOSITORY = Symbol('MedicalRecordRepository');

export interface MedicalRecordRepository {
  save(medicalRecord: MedicalRecord): Promise<void>;
  findById(id: MedicalRecordId): Promise<MedicalRecord | null>;
  findByPatientId(patientId: PatientId): Promise<MedicalRecord[]>;
  findByDoctorId(doctorId: DoctorId): Promise<MedicalRecord[]>;
  findByRegion(region: Region): Promise<MedicalRecord[]>;
  findByPatientIdAndDoctorId(patientId: PatientId, doctorId: DoctorId): Promise<MedicalRecord[]>;
  exists(id: MedicalRecordId): Promise<boolean>;
  delete(id: MedicalRecordId): Promise<void>;
  count(): Promise<number>;
  countByRegion(region: Region): Promise<number>;
  countByPatientId(patientId: PatientId): Promise<number>;
  countByDoctorId(doctorId: DoctorId): Promise<number>;
}