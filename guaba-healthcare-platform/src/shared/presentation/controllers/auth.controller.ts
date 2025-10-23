import { Controller, Post, Body, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { AuthService } from '../../application/services/auth.service';
import { PasswordService } from '../../application/services/password.service';
import { Public } from '../../infrastructure/decorators/public.decorator';
import { CurrentUser } from '../../infrastructure/decorators/current-user.decorator';
import { LoginDto, RegisterDto, ResetPasswordOtpDto, ResetPasswordEmailDto } from '../dto';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private passwordService: PasswordService,
  ) {}

  @Public()
  @Post('login')
  @ApiOperation({ summary: 'Login with email/phone and password' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(@Body() dto: LoginDto) {
    const user = await this.authService.validateUser(dto.username, dto.password);
    return this.authService.login(user);
  }

  @Public()
  @Post('register')
  @ApiOperation({ summary: 'Register new user' })
  @ApiResponse({ status: 201, description: 'User registered successfully' })
  @ApiResponse({ status: 400, description: 'User already exists' })
  async register(@Body() dto: RegisterDto) {
    const user = await this.authService.register(dto);
    return { success: true, user };
  }

  @ApiBearerAuth()
  @Get('me')
  @ApiOperation({ summary: 'Get current user' })
  @ApiResponse({ status: 200, description: 'Current user profile' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getProfile(@CurrentUser() user: any) {
    return user;
  }

  @Public()
  @Post('password/reset/otp/request')
  @ApiOperation({ summary: 'Request password reset via OTP' })
  @ApiResponse({ status: 200, description: 'OTP sent successfully' })
  @ApiResponse({ status: 400, description: 'User not found' })
  async requestPasswordResetOTP(@Body() body: { phone: string }) {
    return this.passwordService.requestPasswordResetOTP(body.phone);
  }

  @Public()
  @Post('password/reset/otp/verify')
  @ApiOperation({ summary: 'Reset password with OTP' })
  @ApiResponse({ status: 200, description: 'Password reset successfully' })
  @ApiResponse({ status: 400, description: 'Invalid or expired OTP' })
  async resetPasswordOTP(@Body() dto: ResetPasswordOtpDto) {
    return this.passwordService.resetPasswordWithOTP(
      dto.phone,
      dto.otp,
      dto.newPassword,
    );
  }

  @Public()
  @Post('password/reset/email/request')
  @ApiOperation({ summary: 'Request password reset via email' })
  @ApiResponse({ status: 200, description: 'Password reset link sent' })
  @ApiResponse({ status: 400, description: 'User not found' })
  async requestPasswordResetEmail(@Body() body: { email: string }) {
    return this.passwordService.requestPasswordResetEmail(body.email);
  }

  @Public()
  @Post('password/reset/email/verify')
  @ApiOperation({ summary: 'Reset password with email token' })
  @ApiResponse({ status: 200, description: 'Password reset successfully' })
  @ApiResponse({ status: 400, description: 'Invalid or expired token' })
  async resetPasswordEmail(@Body() dto: ResetPasswordEmailDto) {
    return this.passwordService.resetPasswordWithToken(
      dto.token,
      dto.newPassword,
    );
  }
}

