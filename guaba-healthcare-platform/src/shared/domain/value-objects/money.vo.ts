import { Currency } from '../enums/currency.enum';
import { InvalidMoneyException } from '../exceptions/invalid-money.exception';

export class Money {
  private readonly amount: number;
  private readonly currency: Currency;

  constructor(amount: number, currency: Currency) {
    this.validate(amount, currency);
    this.amount = Math.round(amount * 100) / 100; // Round to 2 decimal places
    this.currency = currency;
  }

  private validate(amount: number, currency: Currency): void {
    if (amount < 0) {
      throw new InvalidMoneyException('Amount cannot be negative');
    }

    if (!Number.isFinite(amount)) {
      throw new InvalidMoneyException('Amount must be a valid number');
    }

    if (amount > Number.MAX_SAFE_INTEGER / 100) {
      throw new InvalidMoneyException('Amount is too large');
    }

    if (!Object.values(Currency).includes(currency)) {
      throw new InvalidMoneyException(`Invalid currency: ${currency}`);
    }
  }

  add(other: Money): Money {
    this.validateSameCurrency(other);
    return new Money(this.amount + other.amount, this.currency);
  }

  subtract(other: Money): Money {
    this.validateSameCurrency(other);
    const result = this.amount - other.amount;
    if (result < 0) {
      throw new InvalidMoneyException('Subtraction would result in negative amount');
    }
    return new Money(result, this.currency);
  }

  multiply(factor: number): Money {
    if (factor < 0) {
      throw new InvalidMoneyException('Multiplication factor cannot be negative');
    }
    return new Money(this.amount * factor, this.currency);
  }

  divide(divisor: number): Money {
    if (divisor <= 0) {
      throw new InvalidMoneyException('Division by zero or negative number');
    }
    return new Money(this.amount / divisor, this.currency);
  }

  isGreaterThan(other: Money): boolean {
    this.validateSameCurrency(other);
    return this.amount > other.amount;
  }

  isLessThan(other: Money): boolean {
    this.validateSameCurrency(other);
    return this.amount < other.amount;
  }

  equals(other: Money): boolean {
    return this.amount === other.amount && this.currency === other.currency;
  }

  private validateSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new InvalidMoneyException(
        `Cannot operate on different currencies: ${this.currency} and ${other.currency}`
      );
    }
  }

  getAmount(): number {
    return this.amount;
  }

  getCurrency(): Currency {
    return this.currency;
  }

  getAmountInCents(): number {
    return Math.round(this.amount * 100);
  }

  toString(): string {
    return `${this.amount.toFixed(2)} ${this.currency}`;
  }

  static zero(currency: Currency): Money {
    return new Money(0, currency);
  }
}
