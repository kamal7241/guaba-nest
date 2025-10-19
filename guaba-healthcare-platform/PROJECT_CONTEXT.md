# Guaba Healthcare Platform - Project Context

## 🏗️ **Architecture Overview**

This is a **Domain-Driven Design (DDD)** healthcare platform built with **NestJS**, designed for **multi-region deployment** with **compliance requirements** (HIPAA/GDPR).

### **Architecture Pattern**
- **Domain-Driven Design (DDD)** with bounded contexts
- **CQRS** (Command Query Responsibility Segregation)
- **Event Sourcing** for audit trails
- **Multi-Region** deployment with data residency
- **Microservices** architecture with shared kernel

## 🎯 **Bounded Contexts Implemented**

### **1. Shared Kernel** ✅
**Location**: `src/shared/`
- **Value Objects**: `Email`, `Phone`, `Money` with validation
- **Enums**: `Currency`, `Region` with regional information
- **Domain Events**: Base `DomainEvent` class with event handling
- **Exceptions**: Base `DomainException` with structured error handling

### **2. Medical Records** ✅
**Location**: `src/medical-records/`
- **Domain**: `MedicalRecord` (Aggregate), `Consultation`, Value Objects, Events
- **Application**: Commands, Queries, Handlers with CQRS
- **Infrastructure**: Repository interfaces, Database entities
- **Presentation**: REST API controllers, DTOs

**Key Features**:
- Medical record management with regional compliance
- Consultation scheduling with business rules
- Doctor-patient relationships
- Prescription and diagnosis tracking
- Event sourcing for audit trails

### **3. User Management** ✅
**Location**: `src/user-management/`
- **Domain**: `User` entity, `UserType`, `UserStatus` enums
- **Application**: User creation, verification, profile management
- **Infrastructure**: User repository interfaces
- **Presentation**: User management controllers

**Key Features**:
- Multi-role user system (Patient, Doctor, Admin, Staff, Vendor)
- Email and phone verification
- Regional user profiles
- Role-based permissions

### **4. Vendor Management** ✅
**Location**: `src/vendor-management/`
- **Domain**: `Vendor` entity, `VendorType`, `VendorStatus` enums
- **Application**: Vendor registration, verification, management
- **Infrastructure**: Vendor repository interfaces
- **Presentation**: Vendor management controllers

**Key Features**:
- Healthcare provider management (Hospitals, Clinics, Doctors)
- License and insurance tracking
- Consultation fee management
- Regional vendor verification

### **5. Order Management** ✅
**Location**: `src/order-management/`
- **Domain**: `Order` (Aggregate), `OrderItem`, `OrderStatus`, `OrderType` enums
- **Application**: Order creation, status management, scheduling
- **Infrastructure**: Order repository interfaces
- **Presentation**: Order management controllers

**Key Features**:
- Multi-type orders (Appointments, Consultations, Products, Services)
- Order scheduling and rescheduling
- Status workflow management
- Regional order processing

## 🌍 **Multi-Region Support**

### **Supported Regions**
- **KSA** (Saudi Arabia) - HIPAA equivalent compliance
- **UAE** (United Arab Emirates) - GDPR equivalent compliance
- **EGYPT** (Egypt) - Local data residency requirements

### **Regional Features**
- **Data Isolation**: Each region has its own database
- **Compliance**: Region-specific compliance requirements
- **Currency**: Regional currency support (SAR, AED, EGP)
- **Language**: Multi-language support (Arabic, English)
- **Timezone**: Regional timezone handling

## 🔒 **Security & Compliance**

### **Authentication & Authorization**
- JWT-based authentication
- Role-based access control (RBAC)
- Regional access restrictions
- API rate limiting

### **Compliance Features**
- **HIPAA Compliance**: Medical data encryption and audit trails
- **GDPR Compliance**: Data privacy and right to be forgotten
- **Data Residency**: Regional data storage requirements
- **Audit Logging**: Comprehensive audit trails for all operations

## 📊 **Technology Stack**

### **Core Framework**
- **NestJS** - Node.js framework with TypeScript
- **TypeORM** - Database ORM with multi-region support
- **Redis** - Caching and session management
- **MySQL** - Primary database with regional instances

### **Architecture Patterns**
- **CQRS** - Command Query Responsibility Segregation
- **Event Sourcing** - Domain event storage
- **Repository Pattern** - Data access abstraction
- **Domain Events** - Loose coupling between contexts

### **Development Tools**
- **TypeScript** - Strong typing throughout
- **ESLint** - Code quality and style
- **Prettier** - Code formatting
- **Jest** - Testing framework
- **Swagger** - API documentation

## 🚀 **Project Structure**

```
guaba-healthcare-platform/
├── src/
│   ├── shared/                     # Shared kernel
│   │   ├── domain/                # Common domain elements
│   │   ├── infrastructure/        # Shared infrastructure
│   │   └── application/           # Shared application services
│   ├── medical-records/           # Medical Records BC
│   │   ├── domain/               # Domain layer
│   │   ├── application/          # Application layer
│   │   ├── infrastructure/       # Infrastructure layer
│   │   └── presentation/         # Presentation layer
│   ├── user-management/          # User Management BC
│   ├── vendor-management/        # Vendor Management BC
│   ├── order-management/         # Order Management BC
│   ├── app.module.ts             # Main application module
│   └── main.ts                   # Application bootstrap
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── nest-cli.json                 # NestJS CLI configuration
├── env.example                   # Environment variables template
└── README.md                     # Project documentation
```

## 🎯 **Key Business Rules Implemented**

### **Medical Records**
- Medical records are region-specific and cannot cross regions
- Consultations must be scheduled within business hours
- Doctor availability must be checked before scheduling
- Medical data requires audit trails for compliance

### **User Management**
- Users must verify email and phone before activation
- Role-based permissions control access to features
- Regional users can only access regional data
- User profiles support multi-language content

### **Vendor Management**
- Vendors must provide valid licenses and insurance
- Different vendor types have different capabilities
- Regional verification required for vendor activation
- Consultation fees must be set in regional currency

### **Order Management**
- Orders follow a strict status workflow
- Scheduled orders cannot be in the past
- Order items can be modified only in pending status
- Regional orders must comply with local regulations

## 🔄 **Event-Driven Architecture**

### **Domain Events**
- **UserCreated** - When a new user registers
- **UserVerified** - When user completes verification
- **MedicalRecordCreated** - When medical record is created
- **ConsultationAdded** - When consultation is scheduled
- **OrderCreated** - When order is placed
- **OrderCompleted** - When order is finished

### **Event Handling**
- Events are published when domain state changes
- Event handlers can trigger side effects
- Audit trails are maintained through events
- Cross-context communication via events

## 📈 **Scalability Features**

### **Multi-Region Deployment**
- Independent regional deployments
- Regional database instances
- Regional Redis clusters
- Regional API gateways

### **Performance Optimization**
- CQRS for read/write separation
- Event sourcing for audit trails
- Redis caching for session management
- Database connection pooling

### **Monitoring & Observability**
- Structured logging with correlation IDs
- Health checks for all services
- Performance metrics collection
- Error tracking and alerting

## 🧪 **Testing Strategy**

### **Test Types**
- **Unit Tests** - Domain logic and business rules
- **Integration Tests** - Repository and service integration
- **E2E Tests** - Full API workflow testing
- **Contract Tests** - API contract validation

### **Test Coverage**
- Domain entities and value objects
- Application command/query handlers
- Infrastructure repository implementations
- Presentation layer controllers

## 🚀 **Deployment Architecture**

### **Development Environment**
- Single instance with all regions
- Local database and Redis
- Hot reload for development
- Swagger documentation enabled

### **Production Environment**
- Multi-region Kubernetes clusters
- Regional database instances
- Regional Redis clusters
- Load balancers with geo-routing
- CDN for static assets

## 📋 **Next Steps for Development**

### **Immediate Tasks**
1. **Complete Infrastructure Layer**
   - Implement repository classes
   - Add database migrations
   - Configure Redis connections
   - Set up event handlers

2. **Add Authentication & Authorization**
   - JWT token management
   - Role-based guards
   - Regional access controls
   - API rate limiting

3. **Complete Presentation Layer**
   - REST API controllers
   - DTO validation
   - Swagger documentation
   - Error handling middleware

### **Future Enhancements**
1. **Payment System Bounded Context**
2. **Communication Bounded Context**
3. **Analytics Bounded Context**
4. **Mobile API Optimization**
5. **AI/ML Integration**

## 🎯 **Business Value**

### **For Healthcare Providers**
- Streamlined patient management
- Automated appointment scheduling
- Compliance with regional regulations
- Multi-language support for diverse populations

### **For Patients**
- Easy appointment booking
- Medical record access
- Multi-region support
- Secure data handling

### **For Administrators**
- Comprehensive audit trails
- Regional compliance reporting
- User and vendor management
- System monitoring and analytics

This architecture provides a solid foundation for a scalable, compliant, and maintainable healthcare platform that can serve multiple regions while maintaining data residency and regulatory compliance.
