export enum VendorType {
  HOSPITAL = 'HOSPITAL',
  CLINIC = 'CLINIC',
  DOCTOR = 'DOCTOR',
  THERAPIST = 'THERAPIST',
  SPECIALIST = 'SPECIALIST',
  DISTRIBUTOR = 'DISTRIBUTOR',
  DIETITIAN = 'DIETITIAN',
  ARTIST = 'ARTIST',
  NAIL_SPECIALIST = 'NAIL_SPECIALIST',
  HAIR_SPECIALIST = 'HAIR_SPECIALIST',
  TATTOO_ARTIST = 'TATTOO_ARTIST',
  MICROBLADING_SPECIALIST = 'MICROBLADING_SPECIALIST',
  MASSAGE_THERAPIST = 'MASSAGE_THERAPIST'
}

export const VendorTypeInfo = {
  [VendorType.HOSPITAL]: {
    name: 'Hospital',
    description: 'Medical hospital facility',
    requiresLicense: true,
    requiresInsurance: true,
    canHaveStaff: true,
    canAcceptAppointments: true,
    canProvideConsultations: true
  },
  [VendorType.CLINIC]: {
    name: 'Clinic',
    description: 'Medical clinic facility',
    requiresLicense: true,
    requiresInsurance: true,
    canHaveStaff: true,
    canAcceptAppointments: true,
    canProvideConsultations: true
  },
  [VendorType.DOCTOR]: {
    name: 'Doctor',
    description: 'Individual medical doctor',
    requiresLicense: true,
    requiresInsurance: true,
    canHaveStaff: false,
    canAcceptAppointments: true,
    canProvideConsultations: true
  },
  [VendorType.THERAPIST]: {
    name: 'Therapist',
    description: 'Medical therapist',
    requiresLicense: true,
    requiresInsurance: true,
    canHaveStaff: false,
    canAcceptAppointments: true,
    canProvideConsultations: true
  },
  [VendorType.SPECIALIST]: {
    name: 'Specialist',
    description: 'Medical specialist',
    requiresLicense: true,
    requiresInsurance: true,
    canHaveStaff: false,
    canAcceptAppointments: true,
    canProvideConsultations: true
  },
  [VendorType.DISTRIBUTOR]: {
    name: 'Distributor',
    description: 'Medical equipment distributor',
    requiresLicense: true,
    requiresInsurance: false,
    canHaveStaff: true,
    canAcceptAppointments: false,
    canProvideConsultations: false
  },
  [VendorType.DIETITIAN]: {
    name: 'Dietitian',
    description: 'Nutrition and diet specialist',
    requiresLicense: true,
    requiresInsurance: true,
    canHaveStaff: false,
    canAcceptAppointments: true,
    canProvideConsultations: true
  },
  [VendorType.ARTIST]: {
    name: 'Artist',
    description: 'Beauty and cosmetic artist',
    requiresLicense: false,
    requiresInsurance: true,
    canHaveStaff: false,
    canAcceptAppointments: true,
    canProvideConsultations: false
  },
  [VendorType.NAIL_SPECIALIST]: {
    name: 'Nail Specialist',
    description: 'Nail care and beauty specialist',
    requiresLicense: false,
    requiresInsurance: true,
    canHaveStaff: false,
    canAcceptAppointments: true,
    canProvideConsultations: false
  },
  [VendorType.HAIR_SPECIALIST]: {
    name: 'Hair Specialist',
    description: 'Hair care and styling specialist',
    requiresLicense: false,
    requiresInsurance: true,
    canHaveStaff: false,
    canAcceptAppointments: true,
    canProvideConsultations: false
  },
  [VendorType.TATTOO_ARTIST]: {
    name: 'Tattoo Artist',
    description: 'Tattoo and body art specialist',
    requiresLicense: true,
    requiresInsurance: true,
    canHaveStaff: false,
    canAcceptAppointments: true,
    canProvideConsultations: false
  },
  [VendorType.MICROBLADING_SPECIALIST]: {
    name: 'Microblading Specialist',
    description: 'Microblading and eyebrow specialist',
    requiresLicense: true,
    requiresInsurance: true,
    canHaveStaff: false,
    canAcceptAppointments: true,
    canProvideConsultations: false
  },
  [VendorType.MASSAGE_THERAPIST]: {
    name: 'Massage Therapist',
    description: 'Therapeutic massage specialist',
    requiresLicense: true,
    requiresInsurance: true,
    canHaveStaff: false,
    canAcceptAppointments: true,
    canProvideConsultations: true
  }
};
