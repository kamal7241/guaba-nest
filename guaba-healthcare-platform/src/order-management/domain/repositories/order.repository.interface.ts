import { Order } from '../entities/order.entity';
import { OrderId } from '../value-objects/order-id.vo';
import { OrderStatus } from '../enums/order-status.enum';
import { OrderType } from '../enums/order-type.enum';
import { Region } from '@shared/domain/enums/region.enum';

export const ORDER_REPOSITORY = Symbol('OrderRepository');

export interface OrderRepository {
  save(order: Order): Promise<void>;
  findById(id: OrderId): Promise<Order | null>;
  findByCustomerId(customerId: string): Promise<Order[]>;
  findByVendorId(vendorId: string): Promise<Order[]>;
  findByStatus(status: OrderStatus): Promise<Order[]>;
  findByType(type: OrderType): Promise<Order[]>;
  findByRegion(region: Region): Promise<Order[]>;
  findByCustomerIdAndStatus(customerId: string, status: OrderStatus): Promise<Order[]>;
  findByVendorIdAndStatus(vendorId: string, status: OrderStatus): Promise<Order[]>;
  findByScheduledDateRange(startDate: Date, endDate: Date): Promise<Order[]>;
  findPendingOrders(): Promise<Order[]>;
  findOverdueOrders(): Promise<Order[]>;
  exists(id: OrderId): Promise<boolean>;
  delete(id: OrderId): Promise<void>;
  count(): Promise<number>;
  countByStatus(status: OrderStatus): Promise<number>;
  countByType(type: OrderType): Promise<number>;
  countByRegion(region: Region): Promise<number>;
  countByCustomerId(customerId: string): Promise<number>;
  countByVendorId(vendorId: string): Promise<number>;
}
