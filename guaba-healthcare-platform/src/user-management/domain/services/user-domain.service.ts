import { Injectable, Inject } from '@nestjs/common';
import { User } from '../entities/user.entity';
import { UserId } from '../value-objects/user-id.vo';
import { Email } from '@shared/domain/value-objects/email.vo';
import { Phone } from '@shared/domain/value-objects/phone.vo';
import { UserType } from '../enums/user-type.enum';
import { UserStatus } from '../enums/user-status.enum';
import { Region } from '@shared/domain/enums/region.enum';
import { UserRepository, USER_REPOSITORY } from '../repositories/user.repository.interface';
import { InvalidUserException } from '../exceptions/invalid-user.exception';

@Injectable()
export class UserDomainService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository
  ) {}

  async createUser(
    email: Email,
    profile: any,
    type: UserType,
    region: Region,
    phone?: Phone
  ): Promise<User> {
    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new InvalidUserException(
        'User with this email already exists',
        { email: email.getValue() }
      );
    }

    if (phone) {
      const existingUserByPhone = await this.userRepository.findByPhone(phone);
      if (existingUserByPhone) {
        throw new InvalidUserException(
          'User with this phone number already exists',
          { phone: phone.getFullNumber() }
        );
      }
    }

    // Create user ID
    const userId = UserId.generate();

    // Create user entity
    const user = new User(
      userId,
      email,
      profile,
      type,
      region,
      phone
    );

    return user;
  }

  async getUserById(id: UserId): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new InvalidUserException('User not found', { userId: id.getValue() });
    }
    return user;
  }

  async getUserByEmail(email: Email): Promise<User> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new InvalidUserException('User not found', { email: email.getValue() });
    }
    return user;
  }

  async getUserByPhone(phone: Phone): Promise<User> {
    const user = await this.userRepository.findByPhone(phone);
    if (!user) {
      throw new InvalidUserException('User not found', { phone: phone.getFullNumber() });
    }
    return user;
  }

  async getUsersByType(type: UserType): Promise<User[]> {
    return await this.userRepository.findByType(type);
  }

  async getUsersByStatus(status: UserStatus): Promise<User[]> {
    return await this.userRepository.findByStatus(status);
  }

  async getUsersByRegion(region: Region): Promise<User[]> {
    return await this.userRepository.findByRegion(region);
  }

  async verifyUserEmail(user: User): Promise<void> {
    if (user.isEmailVerified()) {
      throw new InvalidUserException('Email is already verified');
    }
    user.verifyEmail();
  }

  async verifyUserPhone(user: User): Promise<void> {
    if (user.isPhoneVerified()) {
      throw new InvalidUserException('Phone is already verified');
    }
    user.verifyPhone();
  }

  async updateUserProfile(user: User, profile: any): Promise<void> {
    if (user.getStatus() === UserStatus.DELETED) {
      throw new InvalidUserException('Cannot update profile of deleted user');
    }
    user.updateProfile(profile);
  }

  async changeUserStatus(user: User, newStatus: UserStatus, reason?: string): Promise<void> {
    if (user.getStatus() === newStatus) {
      return;
    }
    user.changeStatus(newStatus, reason);
  }

  async updateUserPhone(user: User, phone: Phone): Promise<void> {
    if (user.getStatus() === UserStatus.DELETED) {
      throw new InvalidUserException('Cannot update phone of deleted user');
    }
    user.updatePhone(phone);
  }

  async recordUserLogin(user: User): Promise<void> {
    if (user.getStatus() !== UserStatus.ACTIVE) {
      throw new InvalidUserException('Only active users can login');
    }
    user.recordLogin();
  }

  async deleteUser(user: User): Promise<void> {
    if (user.getStatus() === UserStatus.DELETED) {
      throw new InvalidUserException('User is already deleted');
    }
    user.changeStatus(UserStatus.DELETED, 'User deleted');
  }

  async isUserEligibleForMedicalRecords(user: User): Promise<boolean> {
    return user.canAccessMedicalRecords();
  }

  async isUserEligibleForAppointments(user: User): Promise<boolean> {
    return user.canBookAppointments();
  }

  async isUserEligibleForVendorManagement(user: User): Promise<boolean> {
    return user.canManageVendors();
  }

  async isUserFullyVerified(user: User): Promise<boolean> {
    return user.isFullyVerified();
  }
}
