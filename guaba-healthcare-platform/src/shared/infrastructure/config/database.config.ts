import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || '',
  name: process.env.DB_NAME || 'guaba_healthcare',
  
  // Regional database configurations
  regions: {
    KSA: {
      host: process.env.DB_KSA_HOST || process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_KSA_PORT, 10) || parseInt(process.env.DB_PORT, 10) || 3306,
      username: process.env.DB_KSA_USERNAME || process.env.DB_USERNAME || 'root',
      password: process.env.DB_KSA_PASSWORD || process.env.DB_PASSWORD || '',
      name: process.env.DB_KSA_NAME || 'guaba_healthcare_ksa',
    },
    UAE: {
      host: process.env.DB_UAE_HOST || process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_UAE_PORT, 10) || parseInt(process.env.DB_PORT, 10) || 3306,
      username: process.env.DB_UAE_USERNAME || process.env.DB_USERNAME || 'root',
      password: process.env.DB_UAE_PASSWORD || process.env.DB_PASSWORD || '',
      name: process.env.DB_UAE_NAME || 'guaba_healthcare_uae',
    },
    EGYPT: {
      host: process.env.DB_EGYPT_HOST || process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_EGYPT_PORT, 10) || parseInt(process.env.DB_PORT, 10) || 3306,
      username: process.env.DB_EGYPT_USERNAME || process.env.DB_USERNAME || 'root',
      password: process.env.DB_EGYPT_PASSWORD || process.env.DB_PASSWORD || '',
      name: process.env.DB_EGYPT_NAME || 'guaba_healthcare_egypt',
    },
  },

  // Connection pool settings
  pool: {
    max: parseInt(process.env.DB_POOL_MAX, 10) || 10,
    min: parseInt(process.env.DB_POOL_MIN, 10) || 0,
    acquire: parseInt(process.env.DB_POOL_ACQUIRE, 10) || 30000,
    idle: parseInt(process.env.DB_POOL_IDLE, 10) || 10000,
  },

  // SSL configuration
  ssl: process.env.DB_SSL === 'true' ? {
    rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false',
    ca: process.env.DB_SSL_CA,
    key: process.env.DB_SSL_KEY,
    cert: process.env.DB_SSL_CERT,
  } : false,

  // Logging
  logging: process.env.DB_LOGGING === 'true',
  
  // Synchronization (only for development)
  synchronize: process.env.NODE_ENV === 'development' && process.env.DB_SYNCHRONIZE === 'true',
}));

export const databaseConfig = registerAs('database', () => ({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || '',
  name: process.env.DB_NAME || 'guaba_healthcare',
}));
