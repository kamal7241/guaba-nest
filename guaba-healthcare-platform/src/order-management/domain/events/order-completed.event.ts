import { DomainEvent } from '@shared/domain/events/domain-event.base';

export class OrderCompletedEvent extends DomainEvent {
  constructor(
    public readonly orderId: string,
    public readonly customerId: string,
    public readonly vendorId: string,
    public readonly totalAmount: number,
    public readonly currency: string
  ) {
    super();
  }

  getEventName(): string {
    return 'OrderCompleted';
  }

  getAggregateId(): string {
    return this.orderId;
  }

  getEventData(): Record<string, any> {
    return {
      orderId: this.orderId,
      customerId: this.customerId,
      vendorId: this.vendorId,
      totalAmount: this.totalAmount,
      currency: this.currency
    };
  }
}
