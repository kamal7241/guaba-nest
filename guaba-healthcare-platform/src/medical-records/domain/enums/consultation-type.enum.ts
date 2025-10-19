export enum ConsultationType {
  GENERAL_CONSULTATION = 'GENERAL_CONSULTATION',
  SPECIALIST_CONSULTATION = 'SPECIALIST_CONSULTATION',
  FOLLOW_UP = 'FOLLOW_UP',
  EMERGENCY = 'EMERGENCY',
  ROUTINE_CHECKUP = 'ROUTINE_CHECKUP',
  DIAGNOSTIC = 'DIAGNOSTIC',
  TREATMENT_REVIEW = 'TREATMENT_REVIEW',
  PRESCRIPTION_RENEWAL = 'PRESCRIPTION_RENEWAL',
  SECOND_OPINION = 'SECOND_OPINION',
  TELEMEDICINE = 'TELEMEDICINE'
}

export const ConsultationTypeInfo = {
  [ConsultationType.GENERAL_CONSULTATION]: {
    name: 'General Consultation',
    description: 'General medical consultation',
    duration: 30, // minutes
    requiresSpecialist: false
  },
  [ConsultationType.SPECIALIST_CONSULTATION]: {
    name: 'Specialist Consultation',
    description: 'Consultation with a medical specialist',
    duration: 45,
    requiresSpecialist: true
  },
  [ConsultationType.FOLLOW_UP]: {
    name: 'Follow-up',
    description: 'Follow-up consultation',
    duration: 20,
    requiresSpecialist: false
  },
  [ConsultationType.EMERGENCY]: {
    name: 'Emergency',
    description: 'Emergency medical consultation',
    duration: 60,
    requiresSpecialist: false
  },
  [ConsultationType.ROUTINE_CHECKUP]: {
    name: 'Routine Checkup',
    description: 'Routine health checkup',
    duration: 30,
    requiresSpecialist: false
  },
  [ConsultationType.DIAGNOSTIC]: {
    name: 'Diagnostic',
    description: 'Diagnostic consultation',
    duration: 45,
    requiresSpecialist: true
  },
  [ConsultationType.TREATMENT_REVIEW]: {
    name: 'Treatment Review',
    description: 'Review of ongoing treatment',
    duration: 30,
    requiresSpecialist: false
  },
  [ConsultationType.PRESCRIPTION_RENEWAL]: {
    name: 'Prescription Renewal',
    description: 'Prescription renewal consultation',
    duration: 15,
    requiresSpecialist: false
  },
  [ConsultationType.SECOND_OPINION]: {
    name: 'Second Opinion',
    description: 'Second medical opinion',
    duration: 60,
    requiresSpecialist: true
  },
  [ConsultationType.TELEMEDICINE]: {
    name: 'Telemedicine',
    description: 'Remote medical consultation',
    duration: 30,
    requiresSpecialist: false
  }
};
