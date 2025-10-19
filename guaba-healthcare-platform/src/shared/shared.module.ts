import { Module, Global } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

// Infrastructure services
import { DatabaseModule } from './infrastructure/database/database.module';
import { RedisModule } from './infrastructure/redis/redis.module';
import { EventBusModule } from './infrastructure/events/event-bus.module';
import { LoggingModule } from './infrastructure/logging/logging.module';

// Application services
import { AuthenticationService } from './application/services/authentication.service';
import { AuthorizationService } from './application/services/authorization.service';
import { AuditService } from './application/services/audit.service';
import { NotificationService } from './application/services/notification.service';

// Guards and middleware
import { JwtAuthGuard } from './infrastructure/guards/jwt-auth.guard';
import { RoleGuard } from './infrastructure/guards/role.guard';
import { RegionGuard } from './infrastructure/guards/region.guard';

@Global()
@Module({
  imports: [
    ConfigModule,
    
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

    // Infrastructure modules
    DatabaseModule,
    RedisModule,
    EventBusModule,
    LoggingModule,
  ],
  providers: [
    // Application services
    AuthenticationService,
    AuthorizationService,
    AuditService,
    NotificationService,

    // Guards
    JwtAuthGuard,
    RoleGuard,
    RegionGuard,
  ],
  exports: [
    // JWT
    JwtModule,
    
    // Infrastructure modules
    DatabaseModule,
    RedisModule,
    EventBusModule,
    LoggingModule,

    // Application services
    AuthenticationService,
    AuthorizationService,
    AuditService,
    NotificationService,

    // Guards
    JwtAuthGuard,
    RoleGuard,
    RegionGuard,
  ],
})
export class SharedModule {}
