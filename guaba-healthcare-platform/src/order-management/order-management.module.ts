import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';

// Domain services
import { OrderDomainService } from './domain/services/order-domain.service';

// Application handlers
import { CreateOrderHandler } from './application/handlers/create-order.handler';
import { UpdateOrderStatusHandler } from './application/handlers/update-order-status.handler';
import { GetOrderHandler } from './application/handlers/get-order.handler';
import { GetOrdersHandler } from './application/handlers/get-orders.handler';

// Infrastructure
import { OrderRepositoryImpl } from './infrastructure/repositories/order.repository';
import { OrderEntity } from './infrastructure/persistence/order.entity';
import { OrderItemEntity } from './infrastructure/persistence/order-item.entity';

// Presentation
import { OrderController } from './presentation/controllers/order.controller';

// Repository tokens
import { ORDER_REPOSITORY } from './domain/repositories/order.repository.interface';

const CommandHandlers = [
  CreateOrderHandler,
  UpdateOrderStatusHandler,
];

const QueryHandlers = [
  GetOrderHandler,
  GetOrdersHandler,
];

const Repositories = [
  {
    provide: ORDER_REPOSITORY,
    useClass: OrderRepositoryImpl,
  },
];

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([
      OrderEntity,
      OrderItemEntity,
    ]),
  ],
  controllers: [
    OrderController,
  ],
  providers: [
    // Domain services
    OrderDomainService,
    
    // Repositories
    ...Repositories,
    
    // CQRS handlers
    ...CommandHandlers,
    ...QueryHandlers,
  ],
  exports: [
    OrderDomainService,
    ORDER_REPOSITORY,
  ],
})
export class OrderManagementModule {}
