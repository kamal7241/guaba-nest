export class GetMedicalRecordQuery {
  constructor(
    public readonly medicalRecordId: string,
    public readonly requesterId: string,
    public readonly requesterType: 'patient' | 'doctor' | 'admin',
    public readonly includeConsultations: boolean = true,
    public readonly includeDiagnosis: boolean = true,
    public readonly includePrescriptions: boolean = true
  ) {}
}
