// redis/redis.module.ts
import { DynamicModule, Global, Module, Provider } from '@nestjs/common';
import Redis, { Cluster, RedisOptions } from 'ioredis';
import { ConfigService } from '@nestjs/config';

@Global()
@Module({})
export class RedisModule {
  static register(): DynamicModule {
    const redisProvider: Provider = {
      provide: 'REDIS_CLIENT',
      useFactory: (config: ConfigService) => {
        return new Redis({
          host: config.get('REDIS_HOST'),
          port: config.get('REDIS_PORT'),
          password: config.get('REDIS_PASSWORD'),
          retryStrategy: (times) => Math.min(times * 1000, 3000),
        });
      },
      inject: [ConfigService]
    };

    return {
      module: RedisModule,
      providers: [redisProvider],
      exports: ['REDIS_CLIENT'],
    };
  }
}