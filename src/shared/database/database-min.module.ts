import { DynamicModule } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

export class DatabaseMinModule {
  static forRoot(): DynamicModule {
    return {
      module: DatabaseMinModule,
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
            // debug: true,
            // logging: ["query"],
          }),
          inject: [ConfigService]
        })
      ]
    };
  }
}
