export class CreateMedicalRecordCommand {
  constructor(
    public readonly patientId: string,
    public readonly doctorId: string,
    public readonly region: string,
    public readonly consultationType: string,
    public readonly consultationDate: string, // ISO string
    public readonly consultationDuration: number, // minutes
    public readonly consultationNotes: string,
    public readonly fees: number,
    public readonly currency: string,
    public readonly requesterId: string,
    public readonly requesterType: 'doctor' | 'admin' | 'system'
  ) {}
}
