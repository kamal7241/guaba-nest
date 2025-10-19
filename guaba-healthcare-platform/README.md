# Guaba Healthcare Platform

A comprehensive healthcare platform built with Domain-Driven Design (DDD) architecture using NestJS, designed for multi-region deployment with compliance requirements (HIPAA/GDPR).

## 🏗️ Architecture Overview

This platform follows a **Domain-Driven Design (DDD)** approach with **CQRS** and **Event Sourcing** patterns, organized into bounded contexts:

### Bounded Contexts

1. **Medical Records** - Patient medical data, consultations, diagnoses
2. **User Management** - User authentication, profiles, roles
3. **Vendor Management** - Healthcare providers, doctors, clinics
4. **Order Management** - Appointments, services, products
5. **Payment System** - Billing, payments, insurance
6. **Communication** - Messaging, notifications, reviews
7. **Analytics** - Reporting, insights, compliance

### Architecture Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                       │
│  Controllers, DTOs, Mappers, API Documentation            │
├─────────────────────────────────────────────────────────────┤
│                    APPLICATION LAYER                        │
│  Commands, Queries, Handlers, Services, Use Cases         │
├─────────────────────────────────────────────────────────────┤
│                    DOMAIN LAYER                            │
│  Entities, Value Objects, Aggregates, Domain Services     │
├─────────────────────────────────────────────────────────────┤
│                    INFRASTRUCTURE LAYER                     │
│  Repositories, Database, External APIs, Events            │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- MySQL 8.0+
- Redis 6.0+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd guaba-healthcare-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Database setup**
   ```bash
   # Create databases for each region
   mysql -u root -p -e "CREATE DATABASE guaba_healthcare;"
   mysql -u root -p -e "CREATE DATABASE guaba_healthcare_ksa;"
   mysql -u root -p -e "CREATE DATABASE guaba_healthcare_uae;"
   mysql -u root -p -e "CREATE DATABASE guaba_healthcare_egypt;"
   ```

5. **Start Redis**
   ```bash
   redis-server
   ```

6. **Run migrations**
   ```bash
   npm run migration:run
   ```

7. **Start the application**
   ```bash
   # Development
   npm run start:dev
   
   # Production
   npm run build
   npm run start:prod
   ```

## 📚 API Documentation

Once the application is running, visit:
- **Swagger UI**: http://localhost:3000/api/docs
- **API Base URL**: http://localhost:3000/api/v1

## 🏥 Domain Models

### Medical Records Bounded Context

#### Core Entities
- **MedicalRecord**: Aggregate root containing patient medical data
- **Consultation**: Individual medical consultations
- **Diagnosis**: Medical diagnoses with ICD codes
- **Prescription**: Medication prescriptions

#### Value Objects
- **MedicalRecordId**: Unique identifier for medical records
- **PatientId**: Patient identifier with regional information
- **DoctorId**: Healthcare provider identifier
- **Money**: Currency and amount with regional support

#### Domain Events
- **MedicalRecordCreated**: When a new medical record is created
- **ConsultationAdded**: When a consultation is added to a record
- **ConsultationCompleted**: When a consultation is finished

## 🌍 Multi-Region Support

The platform supports multiple regions with data residency compliance:

### Supported Regions
- **KSA** (Saudi Arabia) - HIPAA equivalent compliance
- **UAE** (United Arab Emirates) - GDPR equivalent compliance  
- **EGYPT** (Egypt) - Local data residency requirements

### Regional Features
- **Data Isolation**: Each region has its own database
- **Compliance**: Region-specific compliance requirements
- **Currency**: Regional currency support (SAR, AED, EGP)
- **Language**: Multi-language support (Arabic, English)
- **Timezone**: Regional timezone handling

## 🔒 Security & Compliance

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (RBAC)
- Regional access restrictions
- API rate limiting

### Compliance Features
- **HIPAA Compliance**: Medical data encryption and audit trails
- **GDPR Compliance**: Data privacy and right to be forgotten
- **Data Residency**: Regional data storage requirements
- **Audit Logging**: Comprehensive audit trails for all operations

### Security Measures
- Data encryption at rest and in transit
- Secure API endpoints with authentication
- Input validation and sanitization
- SQL injection prevention
- XSS protection

## 📊 Monitoring & Observability

### Logging
- Structured JSON logging
- Request/response logging
- Error tracking and alerting
- Performance monitoring

### Health Checks
- Database connectivity
- Redis connectivity
- External service health
- Regional service status

### Metrics
- API response times
- Database query performance
- Cache hit rates
- Regional service metrics

## 🧪 Testing

```bash
# Unit tests
npm run test

# Integration tests
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode
npm run test:watch
```

## 📦 Deployment

### Docker Deployment

```bash
# Build image
docker build -t guaba-healthcare-platform .

# Run with docker-compose
docker-compose up -d
```

### Environment Configuration

The application supports multiple environments:
- **Development**: Local development with hot reload
- **Staging**: Pre-production testing environment
- **Production**: Production deployment with optimizations

### Regional Deployment

Each region can be deployed independently:
- **KSA Region**: Deployed in Saudi Arabia data centers
- **UAE Region**: Deployed in UAE data centers
- **Egypt Region**: Deployed in Egypt data centers

## 🔧 Development

### Project Structure

```
src/
├── shared/                     # Shared kernel
│   ├── domain/                # Common domain elements
│   ├── infrastructure/        # Shared infrastructure
│   └── application/           # Shared application services
├── medical-records/           # Medical Records BC
│   ├── domain/               # Domain layer
│   ├── application/          # Application layer
│   ├── infrastructure/       # Infrastructure layer
│   └── presentation/         # Presentation layer
├── user-management/          # User Management BC
├── vendor-management/        # Vendor Management BC
├── order-management/         # Order Management BC
├── payment-system/           # Payment System BC
├── communication/            # Communication BC
└── analytics/               # Analytics BC
```

### Adding New Features

1. **Identify the Bounded Context**: Determine which BC the feature belongs to
2. **Domain Modeling**: Create entities, value objects, and domain services
3. **Application Layer**: Implement commands, queries, and handlers
4. **Infrastructure**: Add repositories and external integrations
5. **Presentation**: Create controllers and DTOs
6. **Tests**: Write comprehensive tests for all layers

### Code Style

- **ESLint**: Enforced code style and best practices
- **Prettier**: Consistent code formatting
- **TypeScript**: Strong typing throughout the application
- **Conventional Commits**: Standardized commit messages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow DDD principles and patterns
- Write comprehensive tests
- Document new features and APIs
- Ensure compliance with security requirements
- Test multi-region functionality

## 📄 License

This project is proprietary software developed for Guaba Healthcare Platform.

## 📞 Support

For support and questions:
- **Documentation**: Check the API docs at `/api/docs`
- **Issues**: Create an issue in the repository
- **Email**: support@guaba.com

## 🗺️ Roadmap

### Phase 1: Core Platform (Completed)
- ✅ DDD Architecture setup
- ✅ Medical Records management
- ✅ Multi-region support
- ✅ Basic compliance features

### Phase 2: Enhanced Features (In Progress)
- 🔄 User Management system
- 🔄 Vendor Management system
- 🔄 Order Management system
- 🔄 Payment System integration

### Phase 3: Advanced Features (Planned)
- 📋 Advanced Analytics
- 📋 Real-time Communication
- 📋 Mobile API optimization
- 📋 AI/ML integration

### Phase 4: Scale & Optimize (Future)
- 📋 Microservices decomposition
- 📋 Event sourcing implementation
- 📋 Advanced monitoring
- 📋 Performance optimization
