import { DomainEvent } from '@shared/domain/events/domain-event.base';
import { UserStatus } from '../enums/user-status.enum';

export class UserStatusChangedEvent extends DomainEvent {
  constructor(
    public readonly userId: string,
    public readonly newStatus: UserStatus,
    public readonly reason: string
  ) {
    super();
  }

  getEventName(): string {
    return 'UserStatusChanged';
  }

  getAggregateId(): string {
    return this.userId;
  }

  getEventData(): Record<string, any> {
    return {
      userId: this.userId,
      newStatus: this.newStatus,
      reason: this.reason
    };
  }
}
