import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { OTPService } from './otp.service';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

@Injectable()
export class PasswordService {
  constructor(
    private prisma: PrismaService,
    private otpService: OTPService,
  ) {}

  // OTP-based password reset
  async requestPasswordResetOTP(phone: string) {
    const user = await this.prisma.user.findFirst({
      where: { phone },
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    // Send OTP via existing OTP service
    await this.otpService.sendOtp(phone, 'KSA');
    
    return { message: 'OTP sent successfully' };
  }

  async resetPasswordWithOTP(phone: string, otp: string, newPassword: string) {
    // Verify OTP
    const isValid = await this.otpService.verifyOtp(phone, otp);
    
    if (!isValid) {
      throw new BadRequestException('Invalid or expired OTP');
    }

    // Update password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.prisma.user.updateMany({
      where: { phone },
      data: { password: hashedPassword },
    });

    return { message: 'Password reset successfully' };
  }

  // Email-based password reset (traditional)
  async requestPasswordResetEmail(email: string) {
    const user = await this.prisma.user.findFirst({
      where: { email },
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    // Generate reset token
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await this.prisma.passwordReset.create({
      data: {
        email,
        token: await bcrypt.hash(token, 10),
        created_at: new Date(),
      },
    });

    // TODO: Send email with reset link containing token
    // For now, return token (in production, send via email)
    return { 
      message: 'Password reset link sent',
      token, // Remove in production
    };
  }

  async resetPasswordWithToken(token: string, newPassword: string) {
    const resetRecord = await this.prisma.passwordReset.findFirst({
      where: {
        created_at: { gte: new Date(Date.now() - 60 * 60 * 1000) },
      },
    });

    if (!resetRecord) {
      throw new BadRequestException('Invalid or expired token');
    }

    const isValid = await bcrypt.compare(token, resetRecord.token);
    if (!isValid) {
      throw new BadRequestException('Invalid token');
    }

    // Update password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.prisma.user.updateMany({
      where: { email: resetRecord.email },
      data: { password: hashedPassword },
    });

    // Delete reset token
    await this.prisma.passwordReset.deleteMany({
      where: { email: resetRecord.email },
    });

    return { message: 'Password reset successfully' };
  }
}

