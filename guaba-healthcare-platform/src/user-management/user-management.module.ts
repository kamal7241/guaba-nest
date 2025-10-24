import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';

// Domain services
import { UserDomainService } from './domain/services/user-domain.service';

// Application handlers
import { CreateUserHandler } from './application/handlers/create-user.handler';
import { VerifyUserHandler } from './application/handlers/verify-user.handler';
import { GetUserHandler } from './application/handlers/get-user.handler';
import { GetUsersHandler } from './application/handlers/get-users.handler';

// Infrastructure
import { UserRepositoryImpl } from './infrastructure/repositories/user.repository';
import { UserEntity } from './infrastructure/persistence/user.entity';

// Presentation
import { UserController } from './presentation/controllers/user.controller';

// Repository tokens
import { USER_REPOSITORY } from './domain/repositories/user.repository.interface';

const CommandHandlers = [
  CreateUserHandler,
  VerifyUserHandler,
];

const QueryHandlers = [
  GetUserHandler,
  GetUsersHandler,
];

const Repositories = [
  {
    provide: USER_REPOSITORY,
    useClass: UserRepositoryImpl,
  },
];

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([
      UserEntity,
    ]),
  ],
  controllers: [
    UserController,
  ],
  providers: [
    // Infrastructure
    UserRepositoryImpl,
    
    // Domain services
    UserDomainService,
    
    // Repositories
    ...Repositories,
    
    // CQRS handlers
    ...CommandHandlers,
    ...QueryHandlers,
  ],
  exports: [
    UserDomainService,
    USER_REPOSITORY,
  ],
})
export class UserManagementModule {}
