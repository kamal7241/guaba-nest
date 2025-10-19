export class GetUserQuery {
  constructor(
    public readonly userId: string,
    public readonly requesterId: string,
    public readonly requesterType: 'user' | 'admin' | 'system',
    public readonly includeProfile: boolean = true,
    public readonly includePermissions: boolean = false
  ) {}
}
