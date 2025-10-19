export class CreateUserCommand {
  constructor(
    public readonly email: string,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly userType: string,
    public readonly region: string,
    public readonly phone?: string,
    public readonly phoneCountryCode?: string,
    public readonly dateOfBirth?: string,
    public readonly gender?: 'MALE' | 'FEMALE' | 'OTHER',
    public readonly bio?: string,
    public readonly preferences?: Record<string, any>
  ) {}
}
