import { Injectable, Inject } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { OTPProxy } from './sms-providers/otp-proxy.interface';
import { OtpExpiredException } from '../../domain/exceptions/otp-expired.exception';
import { OtpLimitExceededException } from '../../domain/exceptions/otp-limit-exceeded.exception';

@Injectable()
export class OTPService {
  constructor(
    @Inject('OTPProxy') private otpProxy: OTPProxy,
    private prisma: PrismaService,
    private config: ConfigService,
  ) {}

  async sendOtp(phoneNumber: string, region: string): Promise<string | null> {
    const phone = this.preparePhone(phoneNumber);

    // Check rate limit
    await this.checkRateLimit(phone);

    // Generate OTP
    const otpCode = this.config.get('otp.testingMode')
      ? '1111'
      : Math.floor(1000 + Math.random() * 9000).toString();

    // Save to database
    await this.prisma.otpVerification.create({
      data: {
        phoneNumber: phone,
        otp: otpCode,
        region,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
      },
    });

    // Send via provider (skip in testing mode)
    if (!this.config.get('otp.testingMode')) {
      await this.otpProxy.sendOtp(phone, otpCode);
    }

    return this.config.get('otp.testingMode') ? otpCode : null;
  }

  async verifyOtp(phoneNumber: string, otp: string): Promise<boolean> {
    const phone = this.preparePhone(phoneNumber);

    const record = await this.prisma.otpVerification.findFirst({
      where: { phoneNumber: phone, otp },
    });

    if (!record) return false;

    // Check expiry
    if (new Date() > record.expiresAt) {
      throw new OtpExpiredException('OTP has expired');
    }

    // Check attempts
    if (record.attempts >= 3) {
      throw new OtpLimitExceededException('Maximum attempts exceeded');
    }

    // Increment attempts
    await this.prisma.otpVerification.update({
      where: { id: record.id },
      data: { attempts: record.attempts + 1 },
    });

    // Verify and delete on success
    if (record.otp === otp) {
      await this.prisma.otpVerification.delete({ where: { id: record.id } });
      return true;
    }

    return false;
  }

  private async checkRateLimit(phoneNumber: string): Promise<void> {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    
    const count = await this.prisma.otpVerification.count({
      where: {
        phoneNumber,
        createdAt: { gte: oneHourAgo },
      },
    });

    if (count >= 3) {
      throw new OtpLimitExceededException('OTP request limit exceeded');
    }
  }

  private preparePhone(phone: string): string {
    return phone.startsWith('+') ? phone : `+${phone}`;
  }
}

