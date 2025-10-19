export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
  FAILED = 'FAILED'
}

export const OrderStatusInfo = {
  [OrderStatus.PENDING]: {
    name: 'Pending',
    description: 'Order is pending confirmation',
    canBeModified: true,
    canBeCancelled: true,
    isActive: true,
    requiresPayment: true
  },
  [OrderStatus.CONFIRMED]: {
    name: 'Confirmed',
    description: 'Order is confirmed and scheduled',
    canBeModified: true,
    canBeCancelled: true,
    isActive: true,
    requiresPayment: false
  },
  [OrderStatus.IN_PROGRESS]: {
    name: 'In Progress',
    description: 'Order is currently being processed',
    canBeModified: false,
    canBeCancelled: false,
    isActive: true,
    requiresPayment: false
  },
  [OrderStatus.COMPLETED]: {
    name: 'Completed',
    description: 'Order has been completed successfully',
    canBeModified: false,
    canBeCancelled: false,
    isActive: false,
    requiresPayment: false
  },
  [OrderStatus.CANCELLED]: {
    name: 'Cancelled',
    description: 'Order has been cancelled',
    canBeModified: false,
    canBeCancelled: false,
    isActive: false,
    requiresPayment: false
  },
  [OrderStatus.REFUNDED]: {
    name: 'Refunded',
    description: 'Order has been refunded',
    canBeModified: false,
    canBeCancelled: false,
    isActive: false,
    requiresPayment: false
  },
  [OrderStatus.FAILED]: {
    name: 'Failed',
    description: 'Order processing failed',
    canBeModified: false,
    canBeCancelled: false,
    isActive: false,
    requiresPayment: false
  }
};
