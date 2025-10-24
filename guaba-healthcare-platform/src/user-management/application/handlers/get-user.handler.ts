import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { Injectable, Inject } from '@nestjs/common';
import { GetUserQuery } from '../queries/get-user.query';
import { UserRepository, USER_REPOSITORY } from '../../domain/repositories/user.repository.interface';
import { UserId } from '../../domain/value-objects/user-id.vo';
import { InvalidUserException } from '../../domain/exceptions/invalid-user.exception';

@Injectable()
@QueryHandler(GetUserQuery)
export class GetUserHandler implements IQueryHandler<GetUserQuery> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository
  ) {}

  async execute(query: GetUserQuery): Promise<any> {
    // Validate input
    this.validateQuery(query);

    // Create value objects
    const userId = new UserId(query.userId);

    // Find user
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new InvalidUserException('User not found', { userId: query.userId });
    }

    // Build response based on query parameters
    const response: any = {
      id: user.getId().getValue(),
      email: user.getEmail().getValue(),
      type: user.getType(),
      status: user.getStatus(),
      region: user.getRegion(),
      emailVerified: user.isEmailVerified(),
      phoneVerified: user.isPhoneVerified(),
      createdAt: user.getCreatedAt(),
      updatedAt: user.getUpdatedAt(),
    };

    // Include profile if requested
    if (query.includeProfile) {
      response.profile = user.getProfile();
      response.phone = user.getPhone()?.getFullNumber();
      response.emailVerifiedAt = user.getEmailVerifiedAt();
      response.phoneVerifiedAt = user.getPhoneVerifiedAt();
      response.lastLoginAt = user.getLastLoginAt();
    }

    // Include permissions if requested
    if (query.includePermissions) {
      response.permissions = {
        canAccessMedicalRecords: user.canAccessMedicalRecords(),
        canBookAppointments: user.canBookAppointments(),
        canManageVendors: user.canManageVendors(),
        isFullyVerified: user.isFullyVerified(),
      };
    }

    return response;
  }

  private validateQuery(query: GetUserQuery): void {
    if (!query.userId || query.userId.trim().length === 0) {
      throw new InvalidUserException('User ID is required');
    }

    if (!query.requesterId || query.requesterId.trim().length === 0) {
      throw new InvalidUserException('Requester ID is required');
    }

    if (!query.requesterType || !['user', 'admin', 'system'].includes(query.requesterType)) {
      throw new InvalidUserException('Valid requester type is required');
    }
  }
}
