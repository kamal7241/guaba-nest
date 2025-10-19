export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
  SUSPENDED = 'SUSPENDED',
  DELETED = 'DELETED'
}

export const UserStatusInfo = {
  [UserStatus.ACTIVE]: {
    name: 'Active',
    description: 'User is active and can use the system',
    canLogin: true,
    canAccessSystem: true,
    requiresVerification: false
  },
  [UserStatus.INACTIVE]: {
    name: 'Inactive',
    description: 'User account is inactive',
    canLogin: false,
    canAccessSystem: false,
    requiresVerification: false
  },
  [UserStatus.PENDING_VERIFICATION]: {
    name: 'Pending Verification',
    description: 'User account is pending email/phone verification',
    canLogin: false,
    canAccessSystem: false,
    requiresVerification: true
  },
  [UserStatus.SUSPENDED]: {
    name: 'Suspended',
    description: 'User account is temporarily suspended',
    canLogin: false,
    canAccessSystem: false,
    requiresVerification: false
  },
  [UserStatus.DELETED]: {
    name: 'Deleted',
    description: 'User account is marked for deletion',
    canLogin: false,
    canAccessSystem: false,
    requiresVerification: false
  }
};
