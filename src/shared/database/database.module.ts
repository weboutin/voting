import { DynamicModule } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

export class DatabaseModule {
  static forRoot(): DynamicModule {
    return {
      module: DatabaseModule,
      imports: [
        TypeOrmModule.forRootAsync({
          useFactory: (config: ConfigService) => ({
            type: 'mysql',
            host: config.get('MYSQL_HOST'),
            port: config.get('MYSQL_PORT'),
            username: config.get('MYSQL_USER'),
            password: config.get('MYSQL_PASSWORD'),
            database: config.get('MYSQL_NAME'),
            autoLoadEntities: true,
            synchronize: true,
            // debug: true,
            // logging: config.get('MYSQL_LOGGING') === 'true',
            // logging: ["query"],
            extra: {
              // ===== 连接池核心参数 =====
              pool: {
                max: 20,               // 最大物理连接数
                min: 5,                // 最小保持连接数
                idleTimeoutMillis: 60000, // 空闲连接回收时间

                // 队列控制参数 (新增规范)
                queueLimit: 100,        // 最大等待队列长度
                waitForAvailable: true, // 队列满时等待可用连接
                acquireTimeoutMillis: 10000 // 从队列获取连接的超时 (替代旧 queueTimeout)
              },
            }
          }),
          inject: [ConfigService]
        })
      ]
    };
  }
}
