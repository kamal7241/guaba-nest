import { v4 as uuidv4 } from 'uuid';

export abstract class DomainEvent {
  public readonly eventId: string;
  public readonly occurredOn: Date;
  public readonly eventVersion: number;

  constructor(eventVersion: number = 1) {
    this.eventId = uuidv4();
    this.occurredOn = new Date();
    this.eventVersion = eventVersion;
  }

  abstract getEventName(): string;
  abstract getAggregateId(): string;
  abstract getEventData(): Record<string, any>;

  toJSON(): Record<string, any> {
    return {
      eventId: this.eventId,
      eventName: this.getEventName(),
      aggregateId: this.getAggregateId(),
      occurredOn: this.occurredOn.toISOString(),
      eventVersion: this.eventVersion,
      eventData: this.getEventData()
    };
  }
}
