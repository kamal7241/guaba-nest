export enum UserType {
  PATIENT = 'PATIENT',
  DOCTOR = 'DOCTOR',
  ADMIN = 'ADMIN',
  STAFF = 'STAFF',
  VENDOR = 'VENDOR',
  SYSTEM = 'SYSTEM'
}

export const UserTypeInfo = {
  [UserType.PATIENT]: {
    name: 'Patient',
    description: 'Healthcare patient',
    permissions: ['VIEW_OWN_MEDICAL_RECORDS', 'BOOK_APPOINTMENTS', 'UPDATE_PROFILE'],
    canAccessMedicalRecords: true,
    canBookAppointments: true,
    canManageVendors: false
  },
  [UserType.DOCTOR]: {
    name: 'Doctor',
    description: 'Healthcare provider',
    permissions: ['VIEW_PATIENT_RECORDS', 'CREATE_MEDICAL_RECORDS', 'MANAGE_CONSULTATIONS', 'UPDATE_PROFILE'],
    canAccessMedicalRecords: true,
    canBookAppointments: false,
    canManageVendors: false
  },
  [UserType.ADMIN]: {
    name: 'Administrator',
    description: 'System administrator',
    permissions: ['MANAGE_ALL_USERS', 'VIEW_ALL_DATA', 'SYSTEM_CONFIGURATION', 'AUDIT_LOGS'],
    canAccessMedicalRecords: true,
    canBookAppointments: false,
    canManageVendors: true
  },
  [UserType.STAFF]: {
    name: 'Staff',
    description: 'Healthcare facility staff',
    permissions: ['VIEW_PATIENT_RECORDS', 'MANAGE_APPOINTMENTS', 'UPDATE_PROFILE'],
    canAccessMedicalRecords: true,
    canBookAppointments: true,
    canManageVendors: false
  },
  [UserType.VENDOR]: {
    name: 'Vendor',
    description: 'Healthcare facility vendor',
    permissions: ['MANAGE_FACILITY', 'VIEW_OWN_DATA', 'UPDATE_PROFILE'],
    canAccessMedicalRecords: false,
    canBookAppointments: false,
    canManageVendors: true
  },
  [UserType.SYSTEM]: {
    name: 'System',
    description: 'System user for automated processes',
    permissions: ['SYSTEM_OPERATIONS', 'AUDIT_LOGS'],
    canAccessMedicalRecords: false,
    canBookAppointments: false,
    canManageVendors: false
  }
};
