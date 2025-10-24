export class GetUsersQuery {
  constructor(
    public readonly type?: string,
    public readonly status?: string,
    public readonly region?: string,
    public readonly page?: number,
    public readonly limit?: number
  ) {}
}
