import { DomainEvent } from '@shared/domain/events/domain-event.base';

export class UserVerifiedEvent extends DomainEvent {
  constructor(
    public readonly userId: string
  ) {
    super();
  }

  getEventName(): string {
    return 'UserVerified';
  }

  getAggregateId(): string {
    return this.userId;
  }

  getEventData(): Record<string, any> {
    return {
      userId: this.userId
    };
  }
}
