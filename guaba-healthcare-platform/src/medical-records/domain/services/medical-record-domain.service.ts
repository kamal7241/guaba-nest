import { Injectable } from '@nestjs/common';
import { MedicalRecordRepository } from '../repositories/medical-record.repository.interface';
import { ConsultationRepository } from '../repositories/consultation.repository.interface';
import { PatientId } from '../value-objects/patient-id.vo';
import { DoctorId } from '../value-objects/doctor-id.vo';
import { MedicalRecordId } from '../value-objects/medical-record-id.vo';
import { Consultation } from '../entities/consultation.entity';
import { Region } from '@shared/domain/enums/region.enum';

@Injectable()
export class MedicalRecordDomainService {
  constructor(
    private readonly medicalRecordRepository: MedicalRecordRepository,
    private readonly consultationRepository: ConsultationRepository
  ) {}

  async canCreateMedicalRecord(
    patientId: PatientId,
    doctorId: DoctorId,
    region: Region
  ): Promise<boolean> {
    // Business rule: Patient must be in the same region
    if (patientId.getRegion() !== region) {
      return false;
    }

    // Business rule: Check if doctor is authorized in this region
    const isDoctorAuthorized = await this.isDoctorAuthorizedInRegion(doctorId, region);
    if (!isDoctorAuthorized) {
      return false;
    }

    // Business rule: Check if patient already has an active medical record with this doctor
    const existingRecords = await this.medicalRecordRepository.findByPatientIdAndDoctorId(
      patientId,
      doctorId
    );

    const hasActiveRecord = existingRecords.some(record => 
      record.getStatus() === 'ACTIVE'
    );

    if (hasActiveRecord) {
      return false;
    }

    return true;
  }

  async canAddConsultation(
    medicalRecordId: MedicalRecordId,
    consultation: Consultation
  ): Promise<boolean> {
    const medicalRecord = await this.medicalRecordRepository.findById(medicalRecordId);
    if (!medicalRecord) {
      return false;
    }

    // Business rule: Medical record must be active
    if (medicalRecord.getStatus() !== 'ACTIVE') {
      return false;
    }

    // Business rule: Check if consultation is within business hours
    if (!this.isWithinBusinessHours(consultation.getScheduledDate())) {
      return false;
    }

    // Business rule: Check if doctor is available at the scheduled time
    const isDoctorAvailable = await this.isDoctorAvailable(
      medicalRecord.getDoctorId(),
      consultation.getScheduledDate(),
      consultation.getDuration()
    );

    if (!isDoctorAvailable) {
      return false;
    }

    // Business rule: Check consultation frequency limits
    const canScheduleMoreConsultations = await this.canScheduleMoreConsultations(
      medicalRecord.getPatientId(),
      consultation.getScheduledDate()
    );

    return canScheduleMoreConsultations;
  }

  async validateConsultationScheduling(
    doctorId: DoctorId,
    scheduledDate: Date,
    duration: number
  ): Promise<{ isValid: boolean; reason?: string }> {
    // Check if the time slot is available
    const scheduledConsultations = await this.consultationRepository.findScheduledConsultations(
      doctorId,
      scheduledDate
    );

    const endTime = new Date(scheduledDate.getTime() + duration * 60000);

    for (const existingConsultation of scheduledConsultations) {
      const existingStart = existingConsultation.getScheduledDate();
      const existingEnd = new Date(existingStart.getTime() + existingConsultation.getDuration() * 60000);

      // Check for overlap
      if (scheduledDate < existingEnd && endTime > existingStart) {
        return {
          isValid: false,
          reason: 'Time slot conflicts with existing consultation'
        };
      }
    }

    // Check business hours
    if (!this.isWithinBusinessHours(scheduledDate)) {
      return {
        isValid: false,
        reason: 'Consultation must be scheduled within business hours (8 AM - 6 PM)'
      };
    }

    // Check if it's not in the past
    if (scheduledDate < new Date()) {
      return {
        isValid: false,
        reason: 'Cannot schedule consultation in the past'
      };
    }

    // Check if it's not too far in the future (e.g., max 6 months)
    const maxFutureDate = new Date();
    maxFutureDate.setMonth(maxFutureDate.getMonth() + 6);
    if (scheduledDate > maxFutureDate) {
      return {
        isValid: false,
        reason: 'Cannot schedule consultation more than 6 months in advance'
      };
    }

    return { isValid: true };
  }

  private async isDoctorAuthorizedInRegion(doctorId: DoctorId, region: Region): Promise<boolean> {
    // Implementation would check doctor's authorization in the specific region
    // This could involve checking licenses, certifications, etc.
    // For now, we'll assume all doctors are authorized (simplified)
    return true;
  }

  private isWithinBusinessHours(date: Date): boolean {
    const hour = date.getHours();
    const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday

    // Business hours: Monday to Friday, 8 AM to 6 PM
    const isWeekday = dayOfWeek >= 1 && dayOfWeek <= 5;
    const isBusinessHour = hour >= 8 && hour < 18;

    return isWeekday && isBusinessHour;
  }

  private async isDoctorAvailable(
    doctorId: DoctorId,
    date: Date,
    duration: number
  ): Promise<boolean> {
    const scheduledConsultations = await this.consultationRepository.findScheduledConsultations(
      doctorId,
      date
    );

    const endTime = new Date(date.getTime() + duration * 60000);

    // Check for conflicts with existing consultations
    for (const consultation of scheduledConsultations) {
      const consultationStart = consultation.getScheduledDate();
      const consultationEnd = new Date(consultationStart.getTime() + consultation.getDuration() * 60000);

      if (date < consultationEnd && endTime > consultationStart) {
        return false;
      }
    }

    return true;
  }

  private async canScheduleMoreConsultations(
    patientId: PatientId,
    scheduledDate: Date
  ): Promise<boolean> {
    // Business rule: Limit consultations per patient per day
    const startOfDay = new Date(scheduledDate);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(scheduledDate);
    endOfDay.setHours(23, 59, 59, 999);

    const consultationsToday = await this.consultationRepository.findByDateRange(
      startOfDay,
      endOfDay
    );

    // Count consultations for this patient today
    const patientConsultationsToday = consultationsToday.filter(consultation => {
      // This would require access to medical record to get patient ID
      // For now, we'll allow it (simplified)
      return false;
    });

    // Business rule: Maximum 3 consultations per patient per day
    return patientConsultationsToday.length < 3;
  }

  async getPatientConsultationHistory(patientId: PatientId): Promise<Consultation[]> {
    const medicalRecords = await this.medicalRecordRepository.findByPatientId(patientId);
    
    const allConsultations: Consultation[] = [];
    for (const record of medicalRecords) {
      allConsultations.push(...record.getConsultations());
    }

    // Sort by date (most recent first)
    return allConsultations.sort((a, b) => 
      b.getScheduledDate().getTime() - a.getScheduledDate().getTime()
    );
  }

  async getDoctorWorkload(doctorId: DoctorId, startDate: Date, endDate: Date): Promise<{
    totalConsultations: number;
    totalHours: number;
    averageConsultationDuration: number;
  }> {
    const consultations = await this.consultationRepository.findByDateRange(startDate, endDate);
    const doctorConsultations = consultations.filter(c => 
      // This would require access to medical record to get doctor ID
      // For now, we'll return empty stats (simplified)
      false
    );

    const totalConsultations = doctorConsultations.length;
    const totalMinutes = doctorConsultations.reduce((sum, c) => sum + c.getDuration(), 0);
    const totalHours = totalMinutes / 60;
    const averageConsultationDuration = totalConsultations > 0 ? totalMinutes / totalConsultations : 0;

    return {
      totalConsultations,
      totalHours,
      averageConsultationDuration
    };
  }
}
