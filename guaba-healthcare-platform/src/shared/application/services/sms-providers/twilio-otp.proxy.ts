import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Twilio } from 'twilio';
import { OTPProxy } from './otp-proxy.interface';

@Injectable()
export class TwilioOtpProxy implements OTPProxy {
  private client: Twilio;

  constructor(private config: ConfigService) {
    const accountSid = this.config.get('otp.twilio.accountSid');
    const authToken = this.config.get('otp.twilio.authToken');
    
    if (accountSid && authToken) {
      this.client = new Twilio(accountSid, authToken);
    }
  }

  async sendOtp(phoneNumber: string, otpCode: string): Promise<boolean> {
    try {
      if (!this.client) {
        console.warn('Twilio client not initialized');
        return false;
      }

      await this.client.verify.v2
        .services(this.config.get('otp.twilio.verifyServiceId'))
        .verifications.create({ to: phoneNumber, channel: 'sms' });
      return true;
    } catch (error) {
      console.error('Twilio OTP send failed:', error);
      return false;
    }
  }

  getProviderName(): string {
    return 'twilio';
  }
}

