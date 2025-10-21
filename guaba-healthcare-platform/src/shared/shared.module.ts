import { Module, Global } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';

// Infrastructure
import { PrismaService } from './infrastructure/prisma/prisma.service';

// OTP Service
import { OTPService } from './application/services/otp.service';
import { TwilioOtpProxy } from './application/services/sms-providers/twilio-otp.proxy';
import { SinchOtpProxy } from './application/services/sms-providers/sinch-otp.proxy';
import { ConnectSaudiOtpProxy } from './application/services/sms-providers/connectsaudi-otp.proxy';

// Controllers
import { OTPController } from './presentation/controllers/otp.controller';

@Global()
@Module({
  imports: [
    ConfigModule,
    HttpModule,
    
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
  controllers: [OTPController],
  providers: [
    // Infrastructure
    PrismaService,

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

    // OTP Service
    OTPService,
  ],
})
export class SharedModule {}
