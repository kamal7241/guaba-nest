# Guaba Healthcare Platform

A comprehensive healthcare platform built with NestJS, featuring user management, medical records, vendor management, and order processing capabilities.

## 🏗️ Architecture

This application follows **Domain-Driven Design (DDD)** principles with **CQRS (Command Query Responsibility Segregation)** pattern:

```
src/
├── shared/                    # Shared infrastructure and utilities
├── user-management/          # User management bounded context
├── medical-records/          # Medical records bounded context (disabled)
├── vendor-management/        # Vendor management bounded context (disabled)
├── order-management/         # Order management bounded context (disabled)
└── app.module.ts            # Main application module
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- MySQL 8.0+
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

3. **Database Setup**
   ```bash
   # Start MySQL service
   brew services start mysql  # macOS
   # or
   sudo systemctl start mysql  # Linux
   
   # Create database
   mysql -u root -e "CREATE DATABASE guaba_healthcare;"
   ```

4. **Environment Configuration**

   ```bash
   # Copy environment template
   cp env.example .env
   
   # Edit .env file with your configuration
   nano .env
   ```

5. **Start the application**

   ```bash
   npm run start
   ```

## 📋 Environment Configuration

### Required Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Application
NODE_ENV=development
PORT=3000
APP_NAME=Guaba Healthcare Platform

# Database Configuration
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_NAME=guaba_healthcare
DB_SSL=false
DB_LOGGING=true
DB_SYNCHRONIZE=true

# Prisma Database URL
DATABASE_URL=mysql://root:your_password@127.0.0.1:3306/guaba_healthcare

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=24h
JWT_REFRESH_EXPIRES_IN=7d

# Redis Configuration (Optional)
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=10
```

### Regional Database Configuration

The platform supports multi-regional deployments:

```env
# KSA Region
DB_KSA_HOST=localhost
DB_KSA_PORT=3306
DB_KSA_USERNAME=root
DB_KSA_PASSWORD=
DB_KSA_NAME=guaba_healthcare_ksa

# UAE Region
DB_UAE_HOST=localhost
DB_UAE_PORT=3306
DB_UAE_USERNAME=root
DB_UAE_PASSWORD=
DB_UAE_NAME=guaba_healthcare_uae

# Egypt Region
DB_EGYPT_HOST=localhost
DB_EGYPT_PORT=3306
DB_EGYPT_USERNAME=root
DB_EGYPT_PASSWORD=
DB_EGYPT_NAME=guaba_healthcare_egypt
```

## 🗄️ Database Setup

### MySQL Configuration

1. **Install MySQL**

   ```bash
   # macOS
   brew install mysql
   
   # Ubuntu/Debian
   sudo apt-get install mysql-server
   ```

2. **Start MySQL Service**

   ```bash
   # macOS
   brew services start mysql
   
   # Linux
   sudo systemctl start mysql
   sudo systemctl enable mysql
   ```

3. **Create Database**

   ```bash
   mysql -u root -p
   CREATE DATABASE guaba_healthcare;
   CREATE DATABASE guaba_healthcare_ksa;
   CREATE DATABASE guaba_healthcare_uae;
   CREATE DATABASE guaba_healthcare_egypt;
   ```

### Database Schema

The application uses **TypeORM** for database management with automatic schema synchronization in development mode.

**Key Tables:**

- `users` - User management
- `otp_verifications` - OTP verification system
- `password_resets` - Password reset functionality
- `roles` & `permissions` - Role-based access control

## 🏛️ Module Architecture

### Currently Active Modules

#### 1. User Management Module (`/user-management`)

- **Domain**: User entities, value objects, and business logic
- **Application**: CQRS handlers for user operations
- **Infrastructure**: TypeORM repository implementation
- **Presentation**: REST API controllers

**Endpoints:**

- `POST /api/v1/users` - Create user
- `GET /api/v1/users/:id` - Get user by ID
- `GET /api/v1/users` - Get users with filtering
- `PUT /api/v1/users/:id/verify` - Verify user

### Disabled Modules (Excluded from Compilation)

The following modules are excluded from TypeScript compilation but remain in the codebase:

- **Medical Records Module** (`/medical-records`)
- **Vendor Management Module** (`/vendor-management`)
- **Order Management Module** (`/order-management`)

To enable these modules:

1. Remove them from the `exclude` section in `tsconfig.json`
2. Uncomment the imports in `app.module.ts`
3. Implement missing files

## 🔧 Development Configuration

### TypeScript Configuration

The `tsconfig.json` excludes disabled modules from compilation:

```json
{
  "exclude": [
    "src/medical-records/**/*",
    "src/order-management/**/*", 
    "src/vendor-management/**/*",
    "src/payment-system/**/*",
    "src/communication/**/*",
    "src/analytics/**/*"
  ]
}
```

### Available Scripts

```bash
# Development
npm run start          # Start application
npm run start:dev      # Start with hot reload
npm run start:debug    # Start with debugging

# Building
npm run build          # Build for production
npm run start:prod     # Start production build

# Database
npm run prisma:generate    # Generate Prisma client
npm run prisma:migrate     # Run database migrations
npm run prisma:studio      # Open Prisma Studio

# Testing
npm run test           # Run unit tests
npm run test:e2e       # Run end-to-end tests
npm run test:cov       # Run tests with coverage
```

## 🌐 API Documentation

Once the application is running, access the API documentation:

- **Swagger UI**: <http://localhost:3000/api/docs>
- **Application**: <http://localhost:3000>

## 🔐 Authentication & Authorization

The platform uses JWT-based authentication with role-based access control:

### User Types

- `PATIENT` - Healthcare patients
- `DOCTOR` - Medical professionals  
- `ADMIN` - System administrators
- `STAFF` - Healthcare staff
- `VENDOR` - External vendors
- `SYSTEM` - System processes

### User Status

- `ACTIVE` - Fully verified and active
- `INACTIVE` - Temporarily disabled
- `PENDING_VERIFICATION` - Awaiting verification
- `SUSPENDED` - Suspended by admin
- `DELETED` - Soft deleted

## 🌍 Regional Support

The platform supports multiple regions:

- **KSA** (Saudi Arabia) - Default region
- **UAE** (United Arab Emirates)
- **EGYPT** (Egypt)
- **KUWAIT**, **BAHRAIN**, **QATAR**, **OMAN**, **JORDAN**, **LEBANON**

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Error**

   ```
   Error: connect ECONNREFUSED ::1:3306
   ```

   **Solution**: Change `DB_HOST=localhost` to `DB_HOST=127.0.0.1` in `.env`

2. **Missing DATABASE_URL**

   ```
   Environment variable not found: DATABASE_URL
   ```

   **Solution**: Add `DATABASE_URL=mysql://root:password@127.0.0.1:3306/guaba_healthcare` to `.env`

3. **TypeScript Compilation Errors**

   ```
   Cannot find module './application/handlers/...'
   ```

   **Solution**: Ensure modules are properly excluded in `tsconfig.json` or implement missing files

4. **Port Already in Use Error**

   ```
   Error: listen EADDRINUSE: address already in use :::3000
   ```

   **Solution**:

   ```bash
   # Find process using port 3000
   lsof -ti:3000
   
   # Kill the process
   kill -9 <PID>
   
   # Or use a different port
   PORT=3001 npm run start
   ```

### Database Connection Issues

If you encounter database connection issues:

1. **Check MySQL Status**

   ```bash
   brew services list | grep mysql
   ```

2. **Test Connection**

   ```bash
   mysql -u root -e "SHOW DATABASES;"
   ```

3. **Check MySQL Binding**

   ```bash
   mysql -u root -e "SHOW VARIABLES LIKE 'bind_address';"
   ```

## 📁 Project Structure

```
guaba-healthcare-platform/
├── src/
│   ├── shared/                    # Shared infrastructure
│   │   ├── domain/               # Shared domain objects
│   │   ├── infrastructure/       # Database, config, etc.
│   │   └── presentation/         # Shared controllers, DTOs
│   ├── user-management/          # User management module
│   │   ├── application/          # CQRS handlers, commands, queries
│   │   ├── domain/              # Domain entities, services
│   │   ├── infrastructure/      # Repositories, persistence
│   │   └── presentation/        # Controllers, DTOs
│   └── app.module.ts            # Main application module
├── prisma/                      # Prisma schema and migrations
├── .env                        # Environment variables
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Contact the development team
- Check the API documentation at `/api/docs`

---

**Note**: This application is currently configured with only the User Management module active. Other modules (Medical Records, Vendor Management, Order Management) are excluded from compilation but can be enabled by following the module activation steps outlined above.
