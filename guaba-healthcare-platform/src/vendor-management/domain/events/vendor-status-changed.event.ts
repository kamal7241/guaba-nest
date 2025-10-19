import { DomainEvent } from '@shared/domain/events/domain-event.base';
import { VendorStatus } from '../enums/vendor-status.enum';

export class VendorStatusChangedEvent extends DomainEvent {
  constructor(
    public readonly vendorId: string,
    public readonly newStatus: VendorStatus,
    public readonly reason: string
  ) {
    super();
  }

  getEventName(): string {
    return 'VendorStatusChanged';
  }

  getAggregateId(): string {
    return this.vendorId;
  }

  getEventData(): Record<string, any> {
    return {
      vendorId: this.vendorId,
      newStatus: this.newStatus,
      reason: this.reason
    };
  }
}
