import { CommandHandler, ICommandHandler, EventBus } from '@nestjs/cqrs';
import { Injectable, Inject } from '@nestjs/common';
import { VerifyUserCommand } from '../commands/verify-user.command';
import { UserRepository, USER_REPOSITORY } from '../../domain/repositories/user.repository.interface';
import { UserId } from '../../domain/value-objects/user-id.vo';
import { InvalidUserException } from '../../domain/exceptions/invalid-user.exception';

@Injectable()
@CommandHandler(VerifyUserCommand)
export class VerifyUserHandler implements ICommandHandler<VerifyUserCommand> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
    private readonly eventBus: EventBus
  ) {}

  async execute(command: VerifyUserCommand): Promise<void> {
    // Validate input
    this.validateCommand(command);

    // Create value objects
    const userId = new UserId(command.userId);

    // Find user
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new InvalidUserException('User not found', { userId: command.userId });
    }

    // TODO: Validate verification code here
    // For now, we'll skip code validation

    // Verify based on type
    if (command.verificationType === 'EMAIL') {
      user.verifyEmail();
    } else if (command.verificationType === 'PHONE') {
      user.verifyPhone();
    } else {
      throw new InvalidUserException('Invalid verification type');
    }

    // Save changes
    await this.userRepository.save(user);

    // Publish domain events
    const events = user.getDomainEvents();
    for (const event of events) {
      this.eventBus.publish(event);
    }

    user.clearDomainEvents();
  }

  private validateCommand(command: VerifyUserCommand): void {
    if (!command.userId || command.userId.trim().length === 0) {
      throw new InvalidUserException('User ID is required');
    }

    if (!command.verificationType || !['EMAIL', 'PHONE'].includes(command.verificationType)) {
      throw new InvalidUserException('Valid verification type is required');
    }

    if (!command.verificationCode || command.verificationCode.trim().length === 0) {
      throw new InvalidUserException('Verification code is required');
    }

    if (!command.requesterId || command.requesterId.trim().length === 0) {
      throw new InvalidUserException('Requester ID is required');
    }

    if (!command.requesterType || !['user', 'admin', 'system'].includes(command.requesterType)) {
      throw new InvalidUserException('Valid requester type is required');
    }
  }
}
