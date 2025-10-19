export enum VendorStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
  SUSPENDED = 'SUSPENDED',
  REJECTED = 'REJECTED',
  DELETED = 'DELETED'
}

export const VendorStatusInfo = {
  [VendorStatus.ACTIVE]: {
    name: 'Active',
    description: 'Vendor is active and can provide services',
    canAcceptAppointments: true,
    canProvideServices: true,
    visibleToPublic: true,
    requiresVerification: false
  },
  [VendorStatus.INACTIVE]: {
    name: 'Inactive',
    description: 'Vendor is inactive',
    canAcceptAppointments: false,
    canProvideServices: false,
    visibleToPublic: false,
    requiresVerification: false
  },
  [VendorStatus.PENDING_VERIFICATION]: {
    name: 'Pending Verification',
    description: 'Vendor is pending verification',
    canAcceptAppointments: false,
    canProvideServices: false,
    visibleToPublic: false,
    requiresVerification: true
  },
  [VendorStatus.SUSPENDED]: {
    name: 'Suspended',
    description: 'Vendor is temporarily suspended',
    canAcceptAppointments: false,
    canProvideServices: false,
    visibleToPublic: false,
    requiresVerification: false
  },
  [VendorStatus.REJECTED]: {
    name: 'Rejected',
    description: 'Vendor application was rejected',
    canAcceptAppointments: false,
    canProvideServices: false,
    visibleToPublic: false,
    requiresVerification: false
  },
  [VendorStatus.DELETED]: {
    name: 'Deleted',
    description: 'Vendor is marked for deletion',
    canAcceptAppointments: false,
    canProvideServices: false,
    visibleToPublic: false,
    requiresVerification: false
  }
};
