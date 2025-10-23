import { DomainEvent } from '@shared/domain/events/domain-event.base';
import { Email } from '@shared/domain/value-objects/email.vo';
import { Phone } from '@shared/domain/value-objects/phone.vo';
import { Money } from '@shared/domain/value-objects/money.vo';
import { Region } from '@shared/domain/enums/region.enum';
import { VendorId } from '../value-objects/vendor-id.vo';
import { VendorType, VendorTypeInfo } from '../enums/vendor-type.enum';
import { VendorStatus, VendorStatusInfo } from '../enums/vendor-status.enum';
import { VendorCreatedEvent } from '../events/vendor-created.event';
import { VendorVerifiedEvent } from '../events/vendor-verified.event';
import { VendorStatusChangedEvent } from '../events/vendor-status-changed.event';
import { InvalidVendorException } from '../exceptions/invalid-vendor.exception';

export interface VendorProfile {
  name: string;
  description?: string;
  website?: string;
  logo?: string;
  coverImage?: string;
  specialties?: string[];
  languages?: string[];
  workingHours?: Record<string, { start: string; end: string; isOpen: boolean }>;
  socialMedia?: {
    instagram?: string;
    twitter?: string;
    facebook?: string;
    linkedin?: string;
  };
}

export interface VendorAddress {
  street: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface VendorLicense {
  number: string;
  type: string;
  issuedBy: string;
  issuedDate: Date;
  expiryDate: Date;
  isActive: boolean;
}

export class Vendor {
  private readonly _id: VendorId;
  private readonly _email: Email;
  private _phone?: Phone;
  private _profile: VendorProfile;
  private _type: VendorType;
  private _status: VendorStatus;
  private _region: Region;
  private _address?: VendorAddress;
  private _license?: VendorLicense;
  private _consultationFee?: Money;
  private _sessionDuration?: number; // in minutes
  private _acceptAppointments: boolean;
  private _acceptOnlineConsultation: boolean;
  private _verified: boolean;
  private _verifiedAt?: Date;
  private _createdAt: Date;
  private _updatedAt: Date;
  private _domainEvents: DomainEvent[];

  constructor(
    id: VendorId,
    email: Email,
    profile: VendorProfile,
    type: VendorType,
    region: Region,
    phone?: Phone
  ) {
    this._id = id;
    this._email = email;
    this._phone = phone;
    this._profile = profile;
    this._type = type;
    this._status = VendorStatus.PENDING_VERIFICATION;
    this._region = region;
    this._acceptAppointments = VendorTypeInfo[type].canAcceptAppointments;
    this._acceptOnlineConsultation = false;
    this._verified = false;
    this._createdAt = new Date();
    this._updatedAt = new Date();
    this._domainEvents = [];

    this.validate();

    this.addDomainEvent(new VendorCreatedEvent(
      this._id.getValue(),
      this._email.getValue(),
      this._type,
      this._region
    ));
  }

  private validate(): void {
    if (!this._id) {
      throw new InvalidVendorException('Vendor ID is required');
    }

    if (!this._email) {
      throw new InvalidVendorException('Email is required');
    }

    if (!this._profile || !this._profile.name) {
      throw new InvalidVendorException('Vendor profile with name is required');
    }

    if (!Object.values(VendorType).includes(this._type)) {
      throw new InvalidVendorException('Valid vendor type is required');
    }

    if (!Object.values(Region).includes(this._region)) {
      throw new InvalidVendorException('Valid region is required');
    }
  }

  verify(): void {
    if (this._verified) {
      throw new InvalidVendorException('Vendor is already verified');
    }

    this._verified = true;
    this._verifiedAt = new Date();
    this._status = VendorStatus.ACTIVE;
    this._updatedAt = new Date();

    this.addDomainEvent(new VendorVerifiedEvent(this._id.getValue()));
    this.addDomainEvent(new VendorStatusChangedEvent(
      this._id.getValue(),
      this._status,
      'Vendor verified'
    ));
  }

  updateProfile(profile: Partial<VendorProfile>): void {
    if (this._status === VendorStatus.DELETED) {
      throw new InvalidVendorException('Cannot update profile of deleted vendor');
    }

    this._profile = { ...this._profile, ...profile };
    this._updatedAt = new Date();
  }

  updateAddress(address: VendorAddress): void {
    if (this._status === VendorStatus.DELETED) {
      throw new InvalidVendorException('Cannot update address of deleted vendor');
    }

    this._address = address;
    this._updatedAt = new Date();
  }

  updateLicense(license: VendorLicense): void {
    if (this._status === VendorStatus.DELETED) {
      throw new InvalidVendorException('Cannot update license of deleted vendor');
    }

    this._license = license;
    this._updatedAt = new Date();
  }

  setConsultationFee(fee: Money): void {
    if (this._status === VendorStatus.DELETED) {
      throw new InvalidVendorException('Cannot set consultation fee for deleted vendor');
    }

    if (!VendorTypeInfo[this._type].canProvideConsultations) {
      throw new InvalidVendorException('This vendor type cannot provide consultations');
    }

    this._consultationFee = fee;
    this._updatedAt = new Date();
  }

  setSessionDuration(duration: number): void {
    if (this._status === VendorStatus.DELETED) {
      throw new InvalidVendorException('Cannot set session duration for deleted vendor');
    }

    if (duration <= 0 || duration > 480) { // Max 8 hours
      throw new InvalidVendorException('Session duration must be between 1 and 480 minutes');
    }

    this._sessionDuration = duration;
    this._updatedAt = new Date();
  }

  changeStatus(newStatus: VendorStatus, reason?: string): void {
    if (this._status === newStatus) {
      return;
    }

    const oldStatus = this._status;
    this._status = newStatus;
    this._updatedAt = new Date();

    this.addDomainEvent(new VendorStatusChangedEvent(
      this._id.getValue(),
      newStatus,
      reason || `Status changed from ${oldStatus} to ${newStatus}`
    ));
  }

  updatePhone(phone: Phone): void {
    if (this._status === VendorStatus.DELETED) {
      throw new InvalidVendorException('Cannot update phone of deleted vendor');
    }

    this._phone = phone;
    this._updatedAt = new Date();
  }

  toggleAppointments(accept: boolean): void {
    if (!VendorTypeInfo[this._type].canAcceptAppointments) {
      throw new InvalidVendorException('This vendor type cannot accept appointments');
    }

    this._acceptAppointments = accept;
    this._updatedAt = new Date();
  }

  toggleOnlineConsultation(accept: boolean): void {
    if (!VendorTypeInfo[this._type].canProvideConsultations) {
      throw new InvalidVendorException('This vendor type cannot provide consultations');
    }

    this._acceptOnlineConsultation = accept;
    this._updatedAt = new Date();
  }

  canAcceptAppointments(): boolean {
    return this._acceptAppointments && VendorStatusInfo[this._status].canAcceptAppointments;
  }

  canProvideConsultations(): boolean {
    return this._acceptOnlineConsultation && VendorStatusInfo[this._status].canProvideServices;
  }

  isFullyVerified(): boolean {
    return this._verified && this._status === VendorStatus.ACTIVE;
  }

  getDisplayName(): string {
    return this._profile.name;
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
  getId(): VendorId { return this._id; }
  getEmail(): Email { return this._email; }
  getPhone(): Phone | undefined { return this._phone; }
  getProfile(): VendorProfile { return { ...this._profile }; }
  getType(): VendorType { return this._type; }
  getStatus(): VendorStatus { return this._status; }
  getRegion(): Region { return this._region; }
  getAddress(): VendorAddress | undefined { return this._address; }
  getLicense(): VendorLicense | undefined { return this._license; }
  getConsultationFee(): Money | undefined { return this._consultationFee; }
  getSessionDuration(): number | undefined { return this._sessionDuration; }
  getAcceptAppointments(): boolean { return this._acceptAppointments; }
  getAcceptOnlineConsultation(): boolean { return this._acceptOnlineConsultation; }
  isVerified(): boolean { return this._verified; }
  getVerifiedAt(): Date | undefined { return this._verifiedAt; }
  getCreatedAt(): Date { return this._createdAt; }
  getUpdatedAt(): Date { return this._updatedAt; }
}
