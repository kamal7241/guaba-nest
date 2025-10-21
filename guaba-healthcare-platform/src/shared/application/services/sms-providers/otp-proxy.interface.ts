export interface OTPProxy {
  sendOtp(phoneNumber: string, otpCode: string): Promise<boolean>;
  getProviderName(): string;
}

