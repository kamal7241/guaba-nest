import { InvalidPhoneException } from '../exceptions/invalid-phone.exception';

export class Phone {
  private readonly value: string;
  private readonly countryCode: string;

  constructor(phone: string, countryCode: string) {
    this.validate(phone, countryCode);
    this.value = this.normalize(phone);
    this.countryCode = countryCode;
  }

  private validate(phone: string, countryCode: string): void {
    if (!phone || phone.trim().length === 0) {
      throw new InvalidPhoneException('Phone number cannot be empty');
    }

    if (!countryCode || countryCode.trim().length === 0) {
      throw new InvalidPhoneException('Country code cannot be empty');
    }

    // Remove all non-digit characters for validation
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 7 || cleanPhone.length > 15) {
      throw new InvalidPhoneException('Phone number must be between 7 and 15 digits');
    }

    // Validate country code format
    const countryCodeRegex = /^\+?[1-9]\d{0,3}$/;
    if (!countryCodeRegex.test(countryCode)) {
      throw new InvalidPhoneException('Invalid country code format');
    }
  }

  private normalize(phone: string): string {
    // Remove all non-digit characters
    return phone.replace(/\D/g, '');
  }

  getValue(): string {
    return this.value;
  }

  getCountryCode(): string {
    return this.countryCode.replace('+', '');
  }

  getFullNumber(): string {
    return `+${this.getCountryCode()}${this.value}`;
  }

  getFormattedNumber(): string {
    // Format based on country code (simplified example)
    if (this.getCountryCode() === '966') { // Saudi Arabia
      return `+966 ${this.value.substring(0, 2)} ${this.value.substring(2, 5)} ${this.value.substring(5)}`;
    }
    return this.getFullNumber();
  }

  equals(other: Phone): boolean {
    return this.value === other.value && this.countryCode === other.countryCode;
  }

  toString(): string {
    return this.getFullNumber();
  }
}
