export class GetPatientMedicalHistoryQuery {
  constructor(
    public readonly patientId: string,
    public readonly requesterId: string,
    public readonly requesterType: 'patient' | 'doctor' | 'admin',
    public readonly startDate?: string, // ISO string
    public readonly endDate?: string, // ISO string
    public readonly consultationType?: string,
    public readonly limit?: number,
    public readonly offset?: number
  ) {}
}
