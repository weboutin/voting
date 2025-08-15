import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from "./user/user.module";
import { DatabaseModule } from './shared/database/database.module';
import { RedisModule } from './shared/redis/redis.module';
import { Logger } from '@nestjs/common';
import { ElectionModule } from './election/election.module';
import { VoteModule } from './vote/vote.module';
import { AdminModule } from './admin/admin.module';


const logger = new Logger("app.module")
const envFilePath = [`.env.${process.env.NODE_ENV}`];
logger.log(`envFilePath: ${envFilePath}`)

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath
    }),
    DatabaseModule.forRoot(),
    RedisModule.register(),
    AdminModule,
    UserModule,
    ElectionModule,
    VoteModule
  ],
})
export class AppModule { }
