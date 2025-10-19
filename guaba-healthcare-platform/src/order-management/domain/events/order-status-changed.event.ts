import { DomainEvent } from '@shared/domain/events/domain-event.base';
import { OrderStatus } from '../enums/order-status.enum';

export class OrderStatusChangedEvent extends DomainEvent {
  constructor(
    public readonly orderId: string,
    public readonly newStatus: OrderStatus,
    public readonly reason: string
  ) {
    super();
  }

  getEventName(): string {
    return 'OrderStatusChanged';
  }

  getAggregateId(): string {
    return this.orderId;
  }

  getEventData(): Record<string, any> {
    return {
      orderId: this.orderId,
      newStatus: this.newStatus,
      reason: this.reason
    };
  }
}
