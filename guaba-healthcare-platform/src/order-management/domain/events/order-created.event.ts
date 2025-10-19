import { DomainEvent } from '@shared/domain/events/domain-event.base';
import { OrderType } from '../enums/order-type.enum';

export class OrderCreatedEvent extends DomainEvent {
  constructor(
    public readonly orderId: string,
    public readonly customerId: string,
    public readonly vendorId: string,
    public readonly orderType: OrderType,
    public readonly totalAmount: number,
    public readonly currency: string
  ) {
    super();
  }

  getEventName(): string {
    return 'OrderCreated';
  }

  getAggregateId(): string {
    return this.orderId;
  }

  getEventData(): Record<string, any> {
    return {
      orderId: this.orderId,
      customerId: this.customerId,
      vendorId: this.vendorId,
      orderType: this.orderType,
      totalAmount: this.totalAmount,
      currency: this.currency
    };
  }
}
