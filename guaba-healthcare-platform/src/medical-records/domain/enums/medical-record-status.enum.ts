export enum MedicalRecordStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  ARCHIVED = 'ARCHIVED',
  TRANSFERRED = 'TRANSFERRED',
  DELETED = 'DELETED'
}

export const MedicalRecordStatusInfo = {
  [MedicalRecordStatus.ACTIVE]: {
    name: 'Active',
    description: 'Medical record is active and can be updated',
    canAddConsultations: true,
    canModify: true
  },
  [MedicalRecordStatus.INACTIVE]: {
    name: 'Inactive',
    description: 'Medical record is inactive but can be reactivated',
    canAddConsultations: false,
    canModify: false
  },
  [MedicalRecordStatus.ARCHIVED]: {
    name: 'Archived',
    description: 'Medical record is archived for long-term storage',
    canAddConsultations: false,
    canModify: false
  },
  [MedicalRecordStatus.TRANSFERRED]: {
    name: 'Transferred',
    description: 'Medical record has been transferred to another provider',
    canAddConsultations: false,
    canModify: false
  },
  [MedicalRecordStatus.DELETED]: {
    name: 'Deleted',
    description: 'Medical record has been marked for deletion',
    canAddConsultations: false,
    canModify: false
  }
};
