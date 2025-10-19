import { DomainEvent } from '@shared/domain/events/domain-event.base';

export class VendorVerifiedEvent extends DomainEvent {
  constructor(
    public readonly vendorId: string
  ) {
    super();
  }

  getEventName(): string {
    return 'VendorVerified';
  }

  getAggregateId(): string {
    return this.vendorId;
  }

  getEventData(): Record<string, any> {
    return {
      vendorId: this.vendorId
    };
  }
}
