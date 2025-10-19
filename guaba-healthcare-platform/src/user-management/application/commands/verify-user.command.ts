export class VerifyUserCommand {
  constructor(
    public readonly userId: string,
    public readonly verificationType: 'EMAIL' | 'PHONE',
    public readonly verificationCode: string,
    public readonly requesterId: string,
    public readonly requesterType: 'user' | 'admin' | 'system'
  ) {}
}
