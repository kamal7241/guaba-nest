import { DomainEvent } from '@shared/domain/events/domain-event.base';

export class OrderCancelledEvent extends DomainEvent {
  constructor(
    public readonly orderId: string,
    public readonly customerId: string,
    public readonly vendorId: string,
    public readonly reason: string
  ) {
    super();
  }

  getEventName(): string {
    return 'OrderCancelled';
  }

  getAggregateId(): string {
    return this.orderId;
  }

  getEventData(): Record<string, any> {
    return {
      orderId: this.orderId,
      customerId: this.customerId,
      vendorId: this.vendorId,
      reason: this.reason
    };
  }
}
