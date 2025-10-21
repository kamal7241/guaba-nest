import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { OTPService } from '../../application/services/otp.service';
import { SendOtpDto } from '../dto/send-otp.dto';
import { VerifyOtpDto } from '../dto/verify-otp.dto';

@Controller('otp')
@ApiTags('OTP')
export class OTPController {
  constructor(private otpService: OTPService) {}

  @Post('send')
  @ApiOperation({ summary: 'Send OTP to phone number' })
  @ApiResponse({ status: 200, description: 'OTP sent successfully' })
  @ApiResponse({ status: 429, description: 'Rate limit exceeded' })
  async sendOtp(@Body() dto: SendOtpDto) {
    const otp = await this.otpService.sendOtp(dto.phone, dto.region);
    return {
      success: true,
      message: 'OTP sent successfully',
      ...(otp && { otp }),
    };
  }

  @Post('verify')
  @ApiOperation({ summary: 'Verify OTP code' })
  @ApiResponse({ status: 200, description: 'OTP verification result' })
  @ApiResponse({ status: 400, description: 'Invalid or expired OTP' })
  async verifyOtp(@Body() dto: VerifyOtpDto) {
    const verified = await this.otpService.verifyOtp(dto.phone, dto.otp);
    return { success: true, verified };
  }
}

