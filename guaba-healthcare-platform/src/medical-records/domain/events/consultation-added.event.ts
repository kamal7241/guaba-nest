import { DomainEvent } from '@shared/domain/events/domain-event.base';
import { ConsultationType } from '../enums/consultation-type.enum';

export class ConsultationAddedEvent extends DomainEvent {
  constructor(
    public readonly medicalRecordId: string,
    public readonly consultationId: string,
    public readonly consultationType: ConsultationType,
    public readonly scheduledDate: Date
  ) {
    super();
  }

  getEventName(): string {
    return 'ConsultationAdded';
  }

  getAggregateId(): string {
    return this.medicalRecordId;
  }

  getEventData(): Record<string, any> {
    return {
      medicalRecordId: this.medicalRecordId,
      consultationId: this.consultationId,
      consultationType: this.consultationType,
      scheduledDate: this.scheduledDate.toISOString()
    };
  }
}
