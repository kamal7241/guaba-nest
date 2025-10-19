import { registerAs } from '@nestjs/config';

export default registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production',
  expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  issuer: process.env.JWT_ISSUER || 'guaba-healthcare-platform',
  audience: process.env.JWT_AUDIENCE || 'guaba-healthcare-users',
  
  // Algorithm settings
  algorithm: process.env.JWT_ALGORITHM || 'HS256',
  
  // Public/Private key settings for RS256 (if using asymmetric encryption)
  publicKey: process.env.JWT_PUBLIC_KEY || undefined,
  privateKey: process.env.JWT_PRIVATE_KEY || undefined,
  
  // Token settings
  accessTokenExpiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRES_IN || '15m',
  refreshTokenExpiresIn: process.env.JWT_REFRESH_TOKEN_EXPIRES_IN || '7d',
  
  // Cookie settings for JWT tokens
  cookie: {
    httpOnly: process.env.JWT_COOKIE_HTTP_ONLY !== 'false',
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.JWT_COOKIE_SAME_SITE || 'strict',
    domain: process.env.JWT_COOKIE_DOMAIN || undefined,
    path: process.env.JWT_COOKIE_PATH || '/',
  },
  
  // Blacklist settings
  blacklist: {
    enabled: process.env.JWT_BLACKLIST_ENABLED === 'true',
    redisKey: process.env.JWT_BLACKLIST_REDIS_KEY || 'jwt:blacklist',
  },
}));

export const jwtConfig = registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production',
  expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  issuer: process.env.JWT_ISSUER || 'guaba-healthcare-platform',
  audience: process.env.JWT_AUDIENCE || 'guaba-healthcare-users',
}));
