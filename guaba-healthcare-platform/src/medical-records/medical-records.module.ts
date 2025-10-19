import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';

// Domain services
import { MedicalRecordDomainService } from './domain/services/medical-record-domain.service';

// Application handlers
import { CreateMedicalRecordHandler } from './application/handlers/create-medical-record.handler';
import { AddConsultationHandler } from './application/handlers/add-consultation.handler';
import { GetMedicalRecordHandler } from './application/handlers/get-medical-record.handler';
import { GetPatientMedicalHistoryHandler } from './application/handlers/get-patient-medical-history.handler';

// Infrastructure
import { MedicalRecordRepositoryImpl } from './infrastructure/repositories/medical-record.repository';
import { ConsultationRepositoryImpl } from './infrastructure/repositories/consultation.repository';
import { MedicalRecordEntity } from './infrastructure/persistence/medical-record.entity';
import { ConsultationEntity } from './infrastructure/persistence/consultation.entity';

// Presentation
import { MedicalRecordController } from './presentation/controllers/medical-record.controller';

// Repository tokens
import { MEDICAL_RECORD_REPOSITORY } from './domain/repositories/medical-record.repository.interface';
import { CONSULTATION_REPOSITORY } from './domain/repositories/consultation.repository.interface';

const CommandHandlers = [
  CreateMedicalRecordHandler,
  AddConsultationHandler,
];

const QueryHandlers = [
  GetMedicalRecordHandler,
  GetPatientMedicalHistoryHandler,
];

const Repositories = [
  {
    provide: MEDICAL_RECORD_REPOSITORY,
    useClass: MedicalRecordRepositoryImpl,
  },
  {
    provide: CONSULTATION_REPOSITORY,
    useClass: ConsultationRepositoryImpl,
  },
];

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([
      MedicalRecordEntity,
      ConsultationEntity,
    ]),
  ],
  controllers: [
    MedicalRecordController,
  ],
  providers: [
    // Domain services
    MedicalRecordDomainService,
    
    // Repositories
    ...Repositories,
    
    // CQRS handlers
    ...CommandHandlers,
    ...QueryHandlers,
  ],
  exports: [
    MedicalRecordDomainService,
    MEDICAL_RECORD_REPOSITORY,
    CONSULTATION_REPOSITORY,
  ],
})
export class MedicalRecordsModule {}
