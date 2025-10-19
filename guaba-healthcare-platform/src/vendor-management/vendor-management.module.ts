import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';

// Domain services
import { VendorDomainService } from './domain/services/vendor-domain.service';

// Application handlers
import { CreateVendorHandler } from './application/handlers/create-vendor.handler';
import { VerifyVendorHandler } from './application/handlers/verify-vendor.handler';
import { GetVendorHandler } from './application/handlers/get-vendor.handler';
import { GetVendorsHandler } from './application/handlers/get-vendors.handler';

// Infrastructure
import { VendorRepositoryImpl } from './infrastructure/repositories/vendor.repository';
import { VendorEntity } from './infrastructure/persistence/vendor.entity';

// Presentation
import { VendorController } from './presentation/controllers/vendor.controller';

// Repository tokens
import { VENDOR_REPOSITORY } from './domain/repositories/vendor.repository.interface';

const CommandHandlers = [
  CreateVendorHandler,
  VerifyVendorHandler,
];

const QueryHandlers = [
  GetVendorHandler,
  GetVendorsHandler,
];

const Repositories = [
  {
    provide: VENDOR_REPOSITORY,
    useClass: VendorRepositoryImpl,
  },
];

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([
      VendorEntity,
    ]),
  ],
  controllers: [
    VendorController,
  ],
  providers: [
    // Domain services
    VendorDomainService,
    
    // Repositories
    ...Repositories,
    
    // CQRS handlers
    ...CommandHandlers,
    ...QueryHandlers,
  ],
  exports: [
    VendorDomainService,
    VENDOR_REPOSITORY,
  ],
})
export class VendorManagementModule {}
