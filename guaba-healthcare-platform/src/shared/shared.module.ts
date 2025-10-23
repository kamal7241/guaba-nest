import { Module, Global } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { PassportModule } from '@nestjs/passport';

// Infrastructure
import { PrismaService } from './infrastructure/prisma/prisma.service';

// Auth Services
import { AuthService } from './application/services/auth.service';
import { PasswordService } from './application/services/password.service';

// OTP Service
import { OTPService } from './application/services/otp.service';
import { TwilioOtpProxy } from './application/services/sms-providers/twilio-otp.proxy';
import { SinchOtpProxy } from './application/services/sms-providers/sinch-otp.proxy';
import { ConnectSaudiOtpProxy } from './application/services/sms-providers/connectsaudi-otp.proxy';

// Strategies
import { JwtStrategy } from './infrastructure/strategies/jwt.strategy';

// Guards
import { JwtAuthGuard } from './domain/guards/jwt-auth.guard';
import { RolesGuard } from './domain/guards/roles.guard';
import { PermissionsGuard } from './domain/guards/permissions.guard';

// Controllers
import { OTPController } from './presentation/controllers/otp.controller';
import { AuthController } from './presentation/controllers/auth.controller';

@Global()
@Module({
  imports: [
    ConfigModule,
    HttpModule,
    PassportModule,
    
    // JWT configuration
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('jwt.secret'),
        signOptions: {
          expiresIn: configService.get('jwt.expiresIn'),
          issuer: configService.get('jwt.issuer'),
          audience: configService.get('jwt.audience'),
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [OTPController, AuthController],
  providers: [
    // Infrastructure
    PrismaService,

    // Auth Services
    AuthService,
    PasswordService,
    JwtStrategy,

    // Guards
    JwtAuthGuard,
    RolesGuard,
    PermissionsGuard,

    // OTP Service
    OTPService,
    TwilioOtpProxy,
    SinchOtpProxy,
    ConnectSaudiOtpProxy,
    {
      provide: 'OTPProxy',
      useFactory: (
        config: ConfigService,
        twilio: TwilioOtpProxy,
        sinch: SinchOtpProxy,
        connectSaudi: ConnectSaudiOtpProxy,
      ) => {
        const provider = config.get('otp.defaultProvider', 'twilio');
        return { twilio, sinch, connectsaudi: connectSaudi }[provider] || twilio;
      },
      inject: [ConfigService, TwilioOtpProxy, SinchOtpProxy, ConnectSaudiOtpProxy],
    },
  ],
  exports: [
    // JWT
    JwtModule,
    
    // Infrastructure
    PrismaService,

    // Auth Services
    AuthService,
    PasswordService,

    // Guards
    JwtAuthGuard,
    RolesGuard,
    PermissionsGuard,

    // OTP Service
    OTPService,
  ],
})
export class SharedModule {}
