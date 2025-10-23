import { DomainEvent } from '@shared/domain/events/domain-event.base';
import { Email } from '@shared/domain/value-objects/email.vo';
import { Phone } from '@shared/domain/value-objects/phone.vo';
import { Region } from '@shared/domain/enums/region.enum';
import { UserId } from '../value-objects/user-id.vo';
import { UserType, UserTypeInfo } from '../enums/user-type.enum';
import { UserStatus } from '../enums/user-status.enum';
import { UserCreatedEvent } from '../events/user-created.event';
import { UserVerifiedEvent } from '../events/user-verified.event';
import { UserStatusChangedEvent } from '../events/user-status-changed.event';
import { InvalidUserException } from '../exceptions/invalid-user.exception';

export interface UserProfile {
  firstName: string;
  lastName: string;
  dateOfBirth?: Date;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  avatar?: string;
  bio?: string;
  preferences?: Record<string, any>;
}

export class User {
  private readonly _id: UserId;
  private readonly _email: Email;
  private _phone?: Phone;
  private _profile: UserProfile;
  private _type: UserType;
  private _status: UserStatus;
  private _region: Region;
  private _emailVerified: boolean;
  private _phoneVerified: boolean;
  private _emailVerifiedAt?: Date;
  private _phoneVerifiedAt?: Date;
  private _lastLoginAt?: Date;
  private readonly _createdAt: Date;
  private _updatedAt: Date;
  private _domainEvents: DomainEvent[];

  constructor(
    id: UserId,
    email: Email,
    profile: UserProfile,
    type: UserType,
    region: Region,
    phone?: Phone
  ) {
    this._id = id;
    this._email = email;
    this._phone = phone;
    this._profile = profile;
    this._type = type;
    this._status = UserStatus.PENDING_VERIFICATION;
    this._region = region;
    this._emailVerified = false;
    this._phoneVerified = phone ? false : true; // If no phone, consider it verified
    this._createdAt = new Date();
    this._updatedAt = new Date();
    this._domainEvents = [];

    this.validate();

    this.addDomainEvent(new UserCreatedEvent(
      this._id.getValue(),
      this._email.getValue(),
      this._type,
      this._region
    ));
  }

  private validate(): void {
    if (!this._id) {
      throw new InvalidUserException('User ID is required');
    }

    if (!this._email) {
      throw new InvalidUserException('Email is required');
    }

    if (!this._profile || !this._profile.firstName || !this._profile.lastName) {
      throw new InvalidUserException('User profile with first and last name is required');
    }

    if (!Object.values(UserType).includes(this._type)) {
      throw new InvalidUserException('Valid user type is required');
    }

    if (!Object.values(Region).includes(this._region)) {
      throw new InvalidUserException('Valid region is required');
    }
  }

  verifyEmail(): void {
    if (this._emailVerified) {
      throw new InvalidUserException('Email is already verified');
    }

    this._emailVerified = true;
    this._emailVerifiedAt = new Date();
    this._updatedAt = new Date();

    // Update status if both email and phone are verified
    if (this._phoneVerified) {
      this._status = UserStatus.ACTIVE;
      this.addDomainEvent(new UserVerifiedEvent(this._id.getValue()));
    }

    this.addDomainEvent(new UserStatusChangedEvent(
      this._id.getValue(),
      this._status,
      'Email verified'
    ));
  }

  verifyPhone(): void {
    if (!this._phone) {
      throw new InvalidUserException('No phone number to verify');
    }

    if (this._phoneVerified) {
      throw new InvalidUserException('Phone is already verified');
    }

    this._phoneVerified = true;
    this._phoneVerifiedAt = new Date();
    this._updatedAt = new Date();

    // Update status if both email and phone are verified
    if (this._emailVerified) {
      this._status = UserStatus.ACTIVE;
      this.addDomainEvent(new UserVerifiedEvent(this._id.getValue()));
    }

    this.addDomainEvent(new UserStatusChangedEvent(
      this._id.getValue(),
      this._status,
      'Phone verified'
    ));
  }

  updateProfile(profile: Partial<UserProfile>): void {
    if (this._status === UserStatus.DELETED) {
      throw new InvalidUserException('Cannot update profile of deleted user');
    }

    this._profile = { ...this._profile, ...profile };
    this._updatedAt = new Date();
  }

  changeStatus(newStatus: UserStatus, reason?: string): void {
    if (this._status === newStatus) {
      return;
    }

    const oldStatus = this._status;
    this._status = newStatus;
    this._updatedAt = new Date();

    this.addDomainEvent(new UserStatusChangedEvent(
      this._id.getValue(),
      newStatus,
      reason || `Status changed from ${oldStatus} to ${newStatus}`
    ));
  }

  updatePhone(phone: Phone): void {
    if (this._status === UserStatus.DELETED) {
      throw new InvalidUserException('Cannot update phone of deleted user');
    }

    this._phone = phone;
    this._phoneVerified = false; // New phone needs verification
    this._phoneVerifiedAt = undefined;
    this._updatedAt = new Date();
  }

  recordLogin(): void {
    if (this._status !== UserStatus.ACTIVE) {
      throw new InvalidUserException('Only active users can login');
    }

    this._lastLoginAt = new Date();
    this._updatedAt = new Date();
  }

  canAccessMedicalRecords(): boolean {
    return UserTypeInfo[this._type].canAccessMedicalRecords;
  }

  canBookAppointments(): boolean {
    return UserTypeInfo[this._type].canBookAppointments;
  }

  canManageVendors(): boolean {
    return UserTypeInfo[this._type].canManageVendors;
  }

  isFullyVerified(): boolean {
    return this._emailVerified && this._phoneVerified;
  }

  getFullName(): string {
    return `${this._profile.firstName} ${this._profile.lastName}`;
  }

  getDisplayName(): string {
    return this.getFullName();
  }

  private addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }

  getDomainEvents(): DomainEvent[] {
    return [...this._domainEvents];
  }

  clearDomainEvents(): void {
    this._domainEvents = [];
  }

  // Getters
  getId(): UserId { return this._id; }
  getEmail(): Email { return this._email; }
  getPhone(): Phone | undefined { return this._phone; }
  getProfile(): UserProfile { return { ...this._profile }; }
  getType(): UserType { return this._type; }
  getStatus(): UserStatus { return this._status; }
  getRegion(): Region { return this._region; }
  isEmailVerified(): boolean { return this._emailVerified; }
  isPhoneVerified(): boolean { return this._phoneVerified; }
  getEmailVerifiedAt(): Date | undefined { return this._emailVerifiedAt; }
  getPhoneVerifiedAt(): Date | undefined { return this._phoneVerifiedAt; }
  getLastLoginAt(): Date | undefined { return this._lastLoginAt; }
  getCreatedAt(): Date { return this._createdAt; }
  getUpdatedAt(): Date { return this._updatedAt; }
}
