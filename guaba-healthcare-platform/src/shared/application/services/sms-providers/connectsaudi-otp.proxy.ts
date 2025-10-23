import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { OTPProxy } from './otp-proxy.interface';

@Injectable()
export class ConnectSaudiOtpProxy implements OTPProxy {
  constructor(
    private config: ConfigService,
    private http: HttpService,
  ) {}

  async sendOtp(phoneNumber: string, otpCode: string): Promise<boolean> {
    try {
      const apiUrl = this.config.get('otp.connectSaudi.apiUrl');
      const user = this.config.get('otp.connectSaudi.user');
      const password = this.config.get('otp.connectSaudi.password');
      const senderId = this.config.get('otp.connectSaudi.senderId');

      if (!apiUrl || !user || !password || !senderId) {
        console.warn('ConnectSaudi configuration incomplete');
        return false;
      }

      await firstValueFrom(
        this.http.get(apiUrl, {
          params: {
            user,
            pwd: password,
            senderid: senderId,
            mobileno: phoneNumber,
            msgtext: otpCode,
            priority: 'High',
            CountryCode: 'ALL',
          },
        }),
      );
      return true;
    } catch (error) {
      console.error('ConnectSaudi OTP send failed:', error);
      return false;
    }
  }

  getProviderName(): string {
    return 'connectsaudi';
  }
}

