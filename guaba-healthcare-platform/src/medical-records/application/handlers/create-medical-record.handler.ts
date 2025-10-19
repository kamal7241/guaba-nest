import { CommandHandler, ICommandHandler, EventBus } from '@nestjs/cqrs';
import { Injectable } from '@nestjs/common';
import { CreateMedicalRecordCommand } from '../commands/create-medical-record.command';
import { MedicalRecordRepository } from '../../domain/repositories/medical-record.repository.interface';
import { MedicalRecordDomainService } from '../../domain/services/medical-record-domain.service';
import { MedicalRecord } from '../../domain/entities/medical-record.entity';
import { Consultation } from '../../domain/entities/consultation.entity';
import { MedicalRecordId } from '../../domain/value-objects/medical-record-id.vo';
import { PatientId } from '../../domain/value-objects/patient-id.vo';
import { DoctorId } from '../../domain/value-objects/doctor-id.vo';
import { ConsultationId } from '../../domain/value-objects/consultation-id.vo';
import { Money } from '@shared/domain/value-objects/money.vo';
import { Currency } from '@shared/domain/enums/currency.enum';
import { Region } from '@shared/domain/enums/region.enum';
import { ConsultationType } from '../../domain/enums/consultation-type.enum';
import { InvalidMedicalRecordException } from '../../domain/exceptions/invalid-medical-record.exception';

@Injectable()
@CommandHandler(CreateMedicalRecordCommand)
export class CreateMedicalRecordHandler implements ICommandHandler<CreateMedicalRecordCommand> {
  constructor(
    private readonly medicalRecordRepository: MedicalRecordRepository,
    private readonly medicalRecordDomainService: MedicalRecordDomainService,
    private readonly eventBus: EventBus
  ) {}

  async execute(command: CreateMedicalRecordCommand): Promise<string> {
    // Validate input
    this.validateCommand(command);

    // Create value objects
    const patientId = new PatientId(command.patientId, command.region as Region);
    const doctorId = new DoctorId(command.doctorId);
    const medicalRecordId = MedicalRecordId.generate();

    // Validate business rules
    const canCreate = await this.medicalRecordDomainService.canCreateMedicalRecord(
      patientId,
      doctorId,
      command.region as Region
    );

    if (!canCreate) {
      throw new InvalidMedicalRecordException(
        'Cannot create medical record for this patient and doctor combination',
        {
          patientId: command.patientId,
          doctorId: command.doctorId,
          region: command.region
        }
      );
    }

    // Create initial consultation
    const consultationId = ConsultationId.generate();
    const consultationType = command.consultationType as ConsultationType;
    const fees = new Money(command.fees, command.currency as Currency);
    const scheduledDate = new Date(command.consultationDate);

    const initialConsultation = new Consultation(
      consultationId,
      consultationType,
      scheduledDate,
      command.consultationDuration,
      command.consultationNotes,
      fees
    );

    // Validate consultation scheduling
    const schedulingValidation = await this.medicalRecordDomainService.validateConsultationScheduling(
      doctorId,
      scheduledDate,
      command.consultationDuration
    );

    if (!schedulingValidation.isValid) {
      throw new InvalidMedicalRecordException(
        `Cannot schedule consultation: ${schedulingValidation.reason}`,
        {
          doctorId: command.doctorId,
          scheduledDate: command.consultationDate,
          duration: command.consultationDuration
        }
      );
    }

    // Create medical record
    const medicalRecord = new MedicalRecord(
      medicalRecordId,
      patientId,
      doctorId,
      initialConsultation
    );

    // Save to repository
    await this.medicalRecordRepository.save(medicalRecord);

    // Publish domain events
    const events = medicalRecord.getDomainEvents();
    for (const event of events) {
      this.eventBus.publish(event);
    }

    medicalRecord.clearDomainEvents();

    return medicalRecordId.getValue();
  }

  private validateCommand(command: CreateMedicalRecordCommand): void {
    if (!command.patientId || command.patientId.trim().length === 0) {
      throw new InvalidMedicalRecordException('Patient ID is required');
    }

    if (!command.doctorId || command.doctorId.trim().length === 0) {
      throw new InvalidMedicalRecordException('Doctor ID is required');
    }

    if (!command.region || !Object.values(Region).includes(command.region as Region)) {
      throw new InvalidMedicalRecordException('Valid region is required');
    }

    if (!command.consultationType || !Object.values(ConsultationType).includes(command.consultationType as ConsultationType)) {
      throw new InvalidMedicalRecordException('Valid consultation type is required');
    }

    if (!command.consultationDate) {
      throw new InvalidMedicalRecordException('Consultation date is required');
    }

    const consultationDate = new Date(command.consultationDate);
    if (isNaN(consultationDate.getTime())) {
      throw new InvalidMedicalRecordException('Valid consultation date is required');
    }

    if (command.consultationDuration <= 0 || command.consultationDuration > 480) {
      throw new InvalidMedicalRecordException('Consultation duration must be between 1 and 480 minutes');
    }

    if (command.fees < 0) {
      throw new InvalidMedicalRecordException('Fees cannot be negative');
    }

    if (!command.currency || !Object.values(Currency).includes(command.currency as Currency)) {
      throw new InvalidMedicalRecordException('Valid currency is required');
    }

    if (!command.requesterId || command.requesterId.trim().length === 0) {
      throw new InvalidMedicalRecordException('Requester ID is required');
    }

    if (!['doctor', 'admin', 'system'].includes(command.requesterType)) {
      throw new InvalidMedicalRecordException('Valid requester type is required');
    }
  }
}
