import { DomainEvent } from '@shared/domain/events/domain-event.base';
import { ConsultationType } from '../enums/consultation-type.enum';
import { Region } from '@shared/domain/enums/region.enum';

export class MedicalRecordCreatedEvent extends DomainEvent {
  constructor(
    public readonly medicalRecordId: string,
    public readonly patientId: string,
    public readonly doctorId: string,
    public readonly initialConsultationType: ConsultationType,
    public readonly region: Region
  ) {
    super();
  }

  getEventName(): string {
    return 'MedicalRecordCreated';
  }

  getAggregateId(): string {
    return this.medicalRecordId;
  }

  getEventData(): Record<string, any> {
    return {
      medicalRecordId: this.medicalRecordId,
      patientId: this.patientId,
      doctorId: this.doctorId,
      initialConsultationType: this.initialConsultationType,
      region: this.region
    };
  }
}
