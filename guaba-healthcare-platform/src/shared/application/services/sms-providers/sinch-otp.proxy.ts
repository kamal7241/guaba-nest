import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { OTPProxy } from './otp-proxy.interface';

@Injectable()
export class SinchOtpProxy implements OTPProxy {
  constructor(
    private config: ConfigService,
    private http: HttpService,
  ) {}

  async sendOtp(phoneNumber: string, otpCode: string): Promise<boolean> {
    try {
      const username = this.config.get('otp.sinch.username');
      const password = this.config.get('otp.sinch.password');
      const baseUrl = this.config.get('otp.sinch.baseUrl');

      if (!username || !password || !baseUrl) {
        console.warn('Sinch configuration incomplete');
        return false;
      }

      const auth = Buffer.from(`${username}:${password}`).toString('base64');

      await firstValueFrom(
        this.http.post(
          baseUrl,
          {
            identity: { type: 'number', endpoint: phoneNumber },
            method: 'sms',
          },
          { headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' } },
        ),
      );
      return true;
    } catch (error) {
      console.error('Sinch OTP send failed:', error);
      return false;
    }
  }

  getProviderName(): string {
    return 'sinch';
  }
}

