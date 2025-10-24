import { CommandHandler, ICommandHandler, EventBus } from '@nestjs/cqrs';
import { Injectable, Inject } from '@nestjs/common';
import { CreateUserCommand } from '../commands/create-user.command';
import { UserRepository, USER_REPOSITORY } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';
import { UserId } from '../../domain/value-objects/user-id.vo';
import { Email } from '@shared/domain/value-objects/email.vo';
import { Phone } from '@shared/domain/value-objects/phone.vo';
import { UserType } from '../../domain/enums/user-type.enum';
import { Region } from '@shared/domain/enums/region.enum';
import { InvalidUserException } from '../../domain/exceptions/invalid-user.exception';

@Injectable()
@CommandHandler(CreateUserCommand)
export class CreateUserHandler implements ICommandHandler<CreateUserCommand> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
    private readonly eventBus: EventBus
  ) {}

  async execute(command: CreateUserCommand): Promise<string> {
    // Validate input
    this.validateCommand(command);

    // Create value objects
    const userId = UserId.generate();
    const email = new Email(command.email);
    const phone = command.phone && command.phoneCountryCode 
      ? new Phone(command.phone, command.phoneCountryCode)
      : undefined;

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new InvalidUserException(
        'User with this email already exists',
        { email: command.email }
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

    // Create user profile
    const profile = {
      firstName: command.firstName,
      lastName: command.lastName,
      dateOfBirth: command.dateOfBirth ? new Date(command.dateOfBirth) : undefined,
      gender: command.gender,
      bio: command.bio,
      preferences: command.preferences || {}
    };

    // Create user entity
    const user = new User(
      userId,
      email,
      profile,
      command.userType as UserType,
      command.region as Region,
      phone
    );

    // Save to repository
    await this.userRepository.save(user);

    // Publish domain events
    const events = user.getDomainEvents();
    for (const event of events) {
      this.eventBus.publish(event);
    }

    user.clearDomainEvents();

    return userId.getValue();
  }

  private validateCommand(command: CreateUserCommand): void {
    if (!command.email || command.email.trim().length === 0) {
      throw new InvalidUserException('Email is required');
    }

    if (!command.firstName || command.firstName.trim().length === 0) {
      throw new InvalidUserException('First name is required');
    }

    if (!command.lastName || command.lastName.trim().length === 0) {
      throw new InvalidUserException('Last name is required');
    }

    if (!command.userType || !Object.values(UserType).includes(command.userType as UserType)) {
      throw new InvalidUserException('Valid user type is required');
    }

    if (!command.region || !Object.values(Region).includes(command.region as Region)) {
      throw new InvalidUserException('Valid region is required');
    }

    if (command.phone && !command.phoneCountryCode) {
      throw new InvalidUserException('Phone country code is required when phone is provided');
    }

    if (command.dateOfBirth) {
      const dateOfBirth = new Date(command.dateOfBirth);
      if (isNaN(dateOfBirth.getTime())) {
        throw new InvalidUserException('Valid date of birth is required');
      }

      // Check if date of birth is not in the future
      if (dateOfBirth > new Date()) {
        throw new InvalidUserException('Date of birth cannot be in the future');
      }

      // Check if user is at least 13 years old
      const age = new Date().getFullYear() - dateOfBirth.getFullYear();
      if (age < 13) {
        throw new InvalidUserException('User must be at least 13 years old');
      }
    }

    if (command.gender && !['MALE', 'FEMALE', 'OTHER'].includes(command.gender)) {
      throw new InvalidUserException('Valid gender is required');
    }
  }
}
