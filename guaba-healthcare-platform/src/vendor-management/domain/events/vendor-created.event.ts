import { DomainEvent } from '@shared/domain/events/domain-event.base';
import { VendorType } from '../enums/vendor-type.enum';
import { Region } from '@shared/domain/enums/region.enum';

export class VendorCreatedEvent extends DomainEvent {
  constructor(
    public readonly vendorId: string,
    public readonly email: string,
    public readonly vendorType: VendorType,
    public readonly region: Region
  ) {
    super();
  }

  getEventName(): string {
    return 'VendorCreated';
  }

  getAggregateId(): string {
    return this.vendorId;
  }

  getEventData(): Record<string, any> {
    return {
      vendorId: this.vendorId,
      email: this.email,
      vendorType: this.vendorType,
      region: this.region
    };
  }
}
