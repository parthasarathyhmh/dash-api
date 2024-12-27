import { CacheModuleAsyncOptions } from '@nestjs/cache-manager';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { redisStore } from 'cache-manager-redis-yet';
import { RedisOptions } from 'ioredis';

export const redisOptions: CacheModuleAsyncOptions = {
  imports: [ConfigModule],
  isGlobal: true,
  useFactory: async (configService: ConfigService) => {
    const store = await redisStore({
      url: configService.get<string>('REDIS_URL'),
    });
    return {
      store: () => store,
    };
  },
  inject: [ConfigService],
};

export function getRedisConfig(): RedisOptions {
  const host = process.env.NODE_ENV === 'dev' ? 'localhost' : 'redis';
  return {
    host,
    port: 6379,
  };
}
