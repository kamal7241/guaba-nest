import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ThrottlerModule } from '@nestjs/throttler';
import { ScheduleModule } from '@nestjs/schedule';

// Shared modules
import { SharedModule } from './shared/shared.module';

// Bounded context modules
import { MedicalRecordsModule } from './medical-records/medical-records.module';
import { UserManagementModule } from './user-management/user-management.module';
import { VendorManagementModule } from './vendor-management/vendor-management.module';
import { OrderManagementModule } from './order-management/order-management.module';
import { PaymentSystemModule } from './payment-system/payment-system.module';
import { CommunicationModule } from './communication/communication.module';
import { AnalyticsModule } from './analytics/analytics.module';

// Configuration
import { databaseConfig } from './shared/infrastructure/config/database.config';
import { redisConfig } from './shared/infrastructure/config/redis.config';
import { jwtConfig } from './shared/infrastructure/config/jwt.config';
import { otpConfig } from './shared/infrastructure/config/otp.config';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
      load: [databaseConfig, redisConfig, jwtConfig, otpConfig],
    }),

    // Database
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('database.host'),
        port: configService.get('database.port'),
        username: configService.get('database.username'),
        password: configService.get('database.password'),
        database: configService.get('database.name'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        migrations: [__dirname + '/shared/infrastructure/database/migrations/*{.ts,.js}'],
        synchronize: configService.get('NODE_ENV') === 'development',
        logging: configService.get('NODE_ENV') === 'development',
        timezone: 'UTC',
        charset: 'utf8mb4',
        extra: {
          connectionLimit: 10,
          acquireTimeout: 60000,
          timeout: 60000,
        },
      }),
      inject: [ConfigService],
    }),

    // CQRS
    CqrsModule,

    // Event handling
    EventEmitterModule.forRoot({
      wildcard: false,
      delimiter: '.',
      newListener: false,
      removeListener: false,
      maxListeners: 10,
      verboseMemoryLeak: false,
      ignoreErrors: false,
    }),

    // Rate limiting
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        ttl: configService.get('THROTTLE_TTL', 60),
        limit: configService.get('THROTTLE_LIMIT', 10),
      }),
      inject: [ConfigService],
    }),

    // Task scheduling
    ScheduleModule.forRoot(),

    // Shared infrastructure
    SharedModule,

    // Bounded contexts
    MedicalRecordsModule,
    UserManagementModule,
    VendorManagementModule,
    OrderManagementModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
