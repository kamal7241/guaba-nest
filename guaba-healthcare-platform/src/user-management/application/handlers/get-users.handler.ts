import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { Injectable, Inject } from '@nestjs/common';
import { GetUsersQuery } from '../queries/get-users.query';
import { UserRepository, USER_REPOSITORY } from '../../domain/repositories/user.repository.interface';
import { UserType } from '../../domain/enums/user-type.enum';
import { UserStatus } from '../../domain/enums/user-status.enum';
import { Region } from '@shared/domain/enums/region.enum';

@Injectable()
@QueryHandler(GetUsersQuery)
export class GetUsersHandler implements IQueryHandler<GetUsersQuery> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository
  ) {}

  async execute(query: GetUsersQuery): Promise<any> {
    let users = [];

    // Apply filters based on query parameters
    if (query.type) {
      users = await this.userRepository.findByType(query.type as UserType);
    } else if (query.status) {
      users = await this.userRepository.findByStatus(query.status as UserStatus);
    } else if (query.region) {
      users = await this.userRepository.findByRegion(query.region as Region);
    } else {
      // If no specific filter, we need to implement a general find method
      // For now, return empty array - this would need to be implemented in the repository
      users = [];
    }

    // Apply pagination
    const page = query.page || 1;
    const limit = query.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedUsers = users.slice(startIndex, endIndex);

    // Transform to response format
    const userData = paginatedUsers.map(user => ({
      id: user.getId().getValue(),
      email: user.getEmail().getValue(),
      phone: user.getPhone()?.getFullNumber(),
      profile: user.getProfile(),
      type: user.getType(),
      status: user.getStatus(),
      region: user.getRegion(),
      emailVerified: user.isEmailVerified(),
      phoneVerified: user.isPhoneVerified(),
      createdAt: user.getCreatedAt(),
      updatedAt: user.getUpdatedAt(),
    }));

    return {
      users: userData,
      pagination: {
        page,
        limit,
        total: users.length,
        totalPages: Math.ceil(users.length / limit),
      },
    };
  }
}
