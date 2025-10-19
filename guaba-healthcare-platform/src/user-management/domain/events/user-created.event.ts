import { DomainEvent } from '@shared/domain/events/domain-event.base';
import { UserType } from '../enums/user-type.enum';
import { Region } from '@shared/domain/enums/region.enum';

export class UserCreatedEvent extends DomainEvent {
  constructor(
    public readonly userId: string,
    public readonly email: string,
    public readonly userType: UserType,
    public readonly region: Region
  ) {
    super();
  }

  getEventName(): string {
    return 'UserCreated';
  }

  getAggregateId(): string {
    return this.userId;
  }

  getEventData(): Record<string, any> {
    return {
      userId: this.userId,
      email: this.email,
      userType: this.userType,
      region: this.region
    };
  }
}
