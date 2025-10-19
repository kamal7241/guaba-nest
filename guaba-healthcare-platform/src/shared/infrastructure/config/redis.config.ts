import { registerAs } from '@nestjs/config';

export default registerAs('redis', () => ({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT, 10) || 6379,
  password: process.env.REDIS_PASSWORD || undefined,
  db: parseInt(process.env.REDIS_DB, 10) || 0,
  
  // Connection settings
  connectTimeout: parseInt(process.env.REDIS_CONNECT_TIMEOUT, 10) || 10000,
  lazyConnect: process.env.REDIS_LAZY_CONNECT === 'true',
  maxRetriesPerRequest: parseInt(process.env.REDIS_MAX_RETRIES_PER_REQUEST, 10) || 3,
  retryDelayOnFailover: parseInt(process.env.REDIS_RETRY_DELAY_ON_FAILOVER, 10) || 100,
  
  // Cluster configuration (if using Redis Cluster)
  cluster: process.env.REDIS_CLUSTER === 'true' ? {
    enableReadyCheck: false,
    redisOptions: {
      password: process.env.REDIS_PASSWORD || undefined,
    },
    nodes: process.env.REDIS_CLUSTER_NODES 
      ? process.env.REDIS_CLUSTER_NODES.split(',').map(node => {
          const [host, port] = node.split(':');
          return { host, port: parseInt(port, 10) };
        })
      : [{ host: 'localhost', port: 6379 }],
  } : undefined,

  // Sentinel configuration (if using Redis Sentinel)
  sentinel: process.env.REDIS_SENTINEL === 'true' ? {
    sentinels: process.env.REDIS_SENTINELS
      ? process.env.REDIS_SENTINELS.split(',').map(sentinel => {
          const [host, port] = sentinel.split(':');
          return { host, port: parseInt(port, 10) };
        })
      : [{ host: 'localhost', port: 26379 }],
    name: process.env.REDIS_SENTINEL_NAME || 'mymaster',
    password: process.env.REDIS_SENTINEL_PASSWORD || undefined,
  } : undefined,

  // Key prefixes for different environments
  keyPrefix: process.env.REDIS_KEY_PREFIX || `guaba:${process.env.NODE_ENV || 'development'}:`,
  
  // TTL settings (in seconds)
  defaultTtl: parseInt(process.env.REDIS_DEFAULT_TTL, 10) || 3600, // 1 hour
  sessionTtl: parseInt(process.env.REDIS_SESSION_TTL, 10) || 86400, // 24 hours
  cacheTtl: parseInt(process.env.REDIS_CACHE_TTL, 10) || 1800, // 30 minutes
}));

export const redisConfig = registerAs('redis', () => ({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT, 10) || 6379,
  password: process.env.REDIS_PASSWORD || undefined,
  db: parseInt(process.env.REDIS_DB, 10) || 0,
}));
