export enum OrderType {
  APPOINTMENT = 'APPOINTMENT',
  CONSULTATION = 'CONSULTATION',
  PRODUCT = 'PRODUCT',
  SERVICE = 'SERVICE',
  PACKAGE = 'PACKAGE',
  SUBSCRIPTION = 'SUBSCRIPTION'
}

export const OrderTypeInfo = {
  [OrderType.APPOINTMENT]: {
    name: 'Appointment',
    description: 'Scheduled appointment with healthcare provider',
    requiresScheduling: true,
    requiresPayment: true,
    canBeRescheduled: true,
    hasDuration: true,
    isRecurring: false
  },
  [OrderType.CONSULTATION]: {
    name: 'Consultation',
    description: 'Medical consultation service',
    requiresScheduling: true,
    requiresPayment: true,
    canBeRescheduled: true,
    hasDuration: true,
    isRecurring: false
  },
  [OrderType.PRODUCT]: {
    name: 'Product',
    description: 'Physical or digital product purchase',
    requiresScheduling: false,
    requiresPayment: true,
    canBeRescheduled: false,
    hasDuration: false,
    isRecurring: false
  },
  [OrderType.SERVICE]: {
    name: 'Service',
    description: 'Healthcare service',
    requiresScheduling: true,
    requiresPayment: true,
    canBeRescheduled: true,
    hasDuration: true,
    isRecurring: false
  },
  [OrderType.PACKAGE]: {
    name: 'Package',
    description: 'Bundle of services or products',
    requiresScheduling: false,
    requiresPayment: true,
    canBeRescheduled: false,
    hasDuration: false,
    isRecurring: false
  },
  [OrderType.SUBSCRIPTION]: {
    name: 'Subscription',
    description: 'Recurring service subscription',
    requiresScheduling: false,
    requiresPayment: true,
    canBeRescheduled: false,
    hasDuration: false,
    isRecurring: true
  }
};
