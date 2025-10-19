import { Money } from '@shared/domain/value-objects/money.vo';
import { InvalidOrderItemException } from '../exceptions/invalid-order-item.exception';

export interface OrderItemDetails {
  name: string;
  description?: string;
  category?: string;
  tags?: string[];
  metadata?: Record<string, any>;
}

export class OrderItem {
  private readonly _id: string;
  private readonly _productId: string;
  private readonly _details: OrderItemDetails;
  private readonly _quantity: number;
  private readonly _unitPrice: Money;
  private readonly _totalPrice: Money;
  private readonly _scheduledDate?: Date;
  private readonly _duration?: number; // in minutes
  private readonly _notes?: string;

  constructor(
    id: string,
    productId: string,
    details: OrderItemDetails,
    quantity: number,
    unitPrice: Money,
    scheduledDate?: Date,
    duration?: number,
    notes?: string
  ) {
    this._id = id;
    this._productId = productId;
    this._details = details;
    this._quantity = quantity;
    this._unitPrice = unitPrice;
    this._scheduledDate = scheduledDate;
    this._duration = duration;
    this._notes = notes;

    this.validate();

    // Calculate total price
    this._totalPrice = unitPrice.multiply(quantity);
  }

  private validate(): void {
    if (!this._id || this._id.trim().length === 0) {
      throw new InvalidOrderItemException('Order item ID is required');
    }

    if (!this._productId || this._productId.trim().length === 0) {
      throw new InvalidOrderItemException('Product ID is required');
    }

    if (!this._details || !this._details.name) {
      throw new InvalidOrderItemException('Order item details with name are required');
    }

    if (this._quantity <= 0) {
      throw new InvalidOrderItemException('Quantity must be greater than 0');
    }

    if (this._quantity > 100) {
      throw new InvalidOrderItemException('Quantity cannot exceed 100');
    }

    if (this._duration && (this._duration <= 0 || this._duration > 480)) {
      throw new InvalidOrderItemException('Duration must be between 1 and 480 minutes');
    }
  }

  updateQuantity(newQuantity: number): OrderItem {
    if (newQuantity <= 0) {
      throw new InvalidOrderItemException('Quantity must be greater than 0');
    }

    return new OrderItem(
      this._id,
      this._productId,
      this._details,
      newQuantity,
      this._unitPrice,
      this._scheduledDate,
      this._duration,
      this._notes
    );
  }

  updateScheduledDate(newDate: Date): OrderItem {
    if (newDate < new Date()) {
      throw new InvalidOrderItemException('Scheduled date cannot be in the past');
    }

    return new OrderItem(
      this._id,
      this._productId,
      this._details,
      this._quantity,
      this._unitPrice,
      newDate,
      this._duration,
      this._notes
    );
  }

  updateNotes(notes: string): OrderItem {
    return new OrderItem(
      this._id,
      this._productId,
      this._details,
      this._quantity,
      this._unitPrice,
      this._scheduledDate,
      this._duration,
      notes
    );
  }

  getTotalPrice(): Money {
    return this._totalPrice;
  }

  getUnitPrice(): Money {
    return this._unitPrice;
  }

  getQuantity(): number {
    return this._quantity;
  }

  getDuration(): number | undefined {
    return this._duration;
  }

  getScheduledDate(): Date | undefined {
    return this._scheduledDate;
  }

  getNotes(): string | undefined {
    return this._notes;
  }

  // Getters
  getId(): string { return this._id; }
  getProductId(): string { return this._productId; }
  getDetails(): OrderItemDetails { return { ...this._details }; }
}
