import { DomainEvent } from '@shared/domain/events/domain-event.base';
import { Money } from '@shared/domain/value-objects/money.vo';
import { Region } from '@shared/domain/enums/region.enum';
import { Currency } from '@shared/domain/enums/currency.enum';
import { OrderId } from '../value-objects/order-id.vo';
import { OrderStatus, OrderStatusInfo } from '../enums/order-status.enum';
import { OrderType, OrderTypeInfo } from '../enums/order-type.enum';
import { OrderItem } from './order-item.entity';
import { OrderCreatedEvent } from '../events/order-created.event';
import { OrderStatusChangedEvent } from '../events/order-status-changed.event';
import { OrderCompletedEvent } from '../events/order-completed.event';
import { OrderCancelledEvent } from '../events/order-cancelled.event';
import { InvalidOrderException } from '../exceptions/invalid-order.exception';

export interface OrderCustomer {
  userId: string;
  name: string;
  email: string;
  phone?: string;
}

export interface OrderVendor {
  vendorId: string;
  name: string;
  email: string;
  phone?: string;
}

export interface OrderAddress {
  street: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export class Order {
  private readonly _id: OrderId;
  private readonly _customer: OrderCustomer;
  private readonly _vendor: OrderVendor;
  private readonly _type: OrderType;
  private _status: OrderStatus;
  private readonly _region: Region;
  private _items: OrderItem[];
  private _subtotal: Money;
  private _taxAmount: Money;
  private _discountAmount: Money;
  private _totalAmount: Money;
  private _address?: OrderAddress;
  private _notes?: string;
  private _cancellationReason?: string;
  private _scheduledDate?: Date;
  private _completedDate?: Date;
  private _cancelledDate?: Date;
  private readonly _createdAt: Date;
  private _updatedAt: Date;
  private _domainEvents: DomainEvent[];

  constructor(
    id: OrderId,
    customer: OrderCustomer,
    vendor: OrderVendor,
    type: OrderType,
    region: Region,
    items: OrderItem[],
    address?: OrderAddress,
    notes?: string,
    scheduledDate?: Date
  ) {
    this._id = id;
    this._customer = customer;
    this._vendor = vendor;
    this._type = type;
    this._status = OrderStatus.PENDING;
    this._region = region;
    this._items = [...items];
    this._address = address;
    this._notes = notes;
    this._scheduledDate = scheduledDate;
    this._createdAt = new Date();
    this._updatedAt = new Date();
    this._domainEvents = [];

    this.validate();
    this.calculateAmounts();

    this.addDomainEvent(new OrderCreatedEvent(
      this._id.getValue(),
      this._customer.userId,
      this._vendor.vendorId,
      this._type,
      this._totalAmount.getAmount(),
      this._totalAmount.getCurrency()
    ));
  }

  private validate(): void {
    if (!this._id) {
      throw new InvalidOrderException('Order ID is required');
    }

    if (!this._customer || !this._customer.userId || !this._customer.name || !this._customer.email) {
      throw new InvalidOrderException('Valid customer information is required');
    }

    if (!this._vendor || !this._vendor.vendorId || !this._vendor.name || !this._vendor.email) {
      throw new InvalidOrderException('Valid vendor information is required');
    }

    if (!Object.values(OrderType).includes(this._type)) {
      throw new InvalidOrderException('Valid order type is required');
    }

    if (!Object.values(Region).includes(this._region)) {
      throw new InvalidOrderException('Valid region is required');
    }

    if (!this._items || this._items.length === 0) {
      throw new InvalidOrderException('Order must have at least one item');
    }

    if (this._items.length > 50) {
      throw new InvalidOrderException('Order cannot have more than 50 items');
    }

    // Validate scheduled date for appointment/consultation orders
    if (OrderTypeInfo[this._type].requiresScheduling && this._scheduledDate) {
      if (this._scheduledDate < new Date()) {
        throw new InvalidOrderException('Scheduled date cannot be in the past');
      }
    }
  }

  private calculateAmounts(): void {
    // Calculate subtotal
    this._subtotal = this._items.reduce(
      (sum, item) => sum.add(item.getTotalPrice()),
      Money.zero(this._items[0]?.getUnitPrice().getCurrency() || Currency.SAR)
    );

    // Calculate tax (simplified - 15% for healthcare services)
    const taxRate = 0.15;
    this._taxAmount = this._subtotal.multiply(taxRate);

    // Calculate discount (initially 0)
    this._discountAmount = Money.zero(this._subtotal.getCurrency());

    // Calculate total
    this._totalAmount = this._subtotal.add(this._taxAmount).subtract(this._discountAmount);
  }

  confirm(): void {
    if (this._status !== OrderStatus.PENDING) {
      throw new InvalidOrderException('Only pending orders can be confirmed');
    }

    this._status = OrderStatus.CONFIRMED;
    this._updatedAt = new Date();

    this.addDomainEvent(new OrderStatusChangedEvent(
      this._id.getValue(),
      this._status,
      'Order confirmed'
    ));
  }

  start(): void {
    if (this._status !== OrderStatus.CONFIRMED) {
      throw new InvalidOrderException('Only confirmed orders can be started');
    }

    this._status = OrderStatus.IN_PROGRESS;
    this._updatedAt = new Date();

    this.addDomainEvent(new OrderStatusChangedEvent(
      this._id.getValue(),
      this._status,
      'Order started'
    ));
  }

  complete(): void {
    if (this._status !== OrderStatus.IN_PROGRESS) {
      throw new InvalidOrderException('Only in-progress orders can be completed');
    }

    this._status = OrderStatus.COMPLETED;
    this._completedDate = new Date();
    this._updatedAt = new Date();

    this.addDomainEvent(new OrderCompletedEvent(
      this._id.getValue(),
      this._customer.userId,
      this._vendor.vendorId,
      this._totalAmount.getAmount(),
      this._totalAmount.getCurrency()
    ));

    this.addDomainEvent(new OrderStatusChangedEvent(
      this._id.getValue(),
      this._status,
      'Order completed'
    ));
  }

  cancel(reason: string): void {
    if (!OrderStatusInfo[this._status].canBeCancelled) {
      throw new InvalidOrderException(`Order in ${this._status} status cannot be cancelled`);
    }

    this._status = OrderStatus.CANCELLED;
    this._cancellationReason = reason;
    this._cancelledDate = new Date();
    this._updatedAt = new Date();

    this.addDomainEvent(new OrderCancelledEvent(
      this._id.getValue(),
      this._customer.userId,
      this._vendor.vendorId,
      reason
    ));

    this.addDomainEvent(new OrderStatusChangedEvent(
      this._id.getValue(),
      this._status,
      `Order cancelled: ${reason}`
    ));
  }

  addItem(item: OrderItem): void {
    if (this._status !== OrderStatus.PENDING) {
      throw new InvalidOrderException('Items can only be added to pending orders');
    }

    this._items.push(item);
    this.calculateAmounts();
    this._updatedAt = new Date();
  }

  removeItem(itemId: string): void {
    if (this._status !== OrderStatus.PENDING) {
      throw new InvalidOrderException('Items can only be removed from pending orders');
    }

    const itemIndex = this._items.findIndex(item => item.getId() === itemId);
    if (itemIndex === -1) {
      throw new InvalidOrderException('Item not found in order');
    }

    this._items.splice(itemIndex, 1);
    
    if (this._items.length === 0) {
      throw new InvalidOrderException('Order must have at least one item');
    }

    this.calculateAmounts();
    this._updatedAt = new Date();
  }

  updateScheduledDate(newDate: Date): void {
    if (!OrderTypeInfo[this._type].canBeRescheduled) {
      throw new InvalidOrderException('This order type cannot be rescheduled');
    }

    if (this._status !== OrderStatus.PENDING && this._status !== OrderStatus.CONFIRMED) {
      throw new InvalidOrderException('Only pending or confirmed orders can be rescheduled');
    }

    if (newDate < new Date()) {
      throw new InvalidOrderException('Scheduled date cannot be in the past');
    }

    this._scheduledDate = newDate;
    this._updatedAt = new Date();
  }

  updateNotes(notes: string): void {
    if (this._status === OrderStatus.COMPLETED || this._status === OrderStatus.CANCELLED) {
      throw new InvalidOrderException('Cannot update notes for completed or cancelled orders');
    }

    this._notes = notes;
    this._updatedAt = new Date();
  }

  getTotalDuration(): number {
    return this._items.reduce((total, item) => {
      return total + (item.getDuration() || 0);
    }, 0);
  }

  getEarliestScheduledDate(): Date | undefined {
    const scheduledDates = this._items
      .map(item => item.getScheduledDate())
      .filter(date => date !== undefined) as Date[];

    if (scheduledDates.length === 0) {
      return this._scheduledDate;
    }

    return new Date(Math.min(...scheduledDates.map(date => date.getTime())));
  }

  getLatestScheduledDate(): Date | undefined {
    const scheduledDates = this._items
      .map(item => item.getScheduledDate())
      .filter(date => date !== undefined) as Date[];

    if (scheduledDates.length === 0) {
      return this._scheduledDate;
    }

    return new Date(Math.max(...scheduledDates.map(date => date.getTime())));
  }

  private addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }

  getDomainEvents(): DomainEvent[] {
    return [...this._domainEvents];
  }

  clearDomainEvents(): void {
    this._domainEvents = [];
  }

  // Getters
  getId(): OrderId { return this._id; }
  getCustomer(): OrderCustomer { return { ...this._customer }; }
  getVendor(): OrderVendor { return { ...this._vendor }; }
  getType(): OrderType { return this._type; }
  getStatus(): OrderStatus { return this._status; }
  getRegion(): Region { return this._region; }
  getItems(): OrderItem[] { return [...this._items]; }
  getSubtotal(): Money { return this._subtotal; }
  getTaxAmount(): Money { return this._taxAmount; }
  getDiscountAmount(): Money { return this._discountAmount; }
  getTotalAmount(): Money { return this._totalAmount; }
  getAddress(): OrderAddress | undefined { return this._address; }
  getNotes(): string | undefined { return this._notes; }
  getCancellationReason(): string | undefined { return this._cancellationReason; }
  getScheduledDate(): Date | undefined { return this._scheduledDate; }
  getCompletedDate(): Date | undefined { return this._completedDate; }
  getCancelledDate(): Date | undefined { return this._cancelledDate; }
  getCreatedAt(): Date { return this._createdAt; }
  getUpdatedAt(): Date { return this._updatedAt; }
}
