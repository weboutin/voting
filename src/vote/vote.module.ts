import { Module } from '@nestjs/common';
import { VoteController } from './vote.controller';
import { VoteService } from './vote.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VoteEntity } from './vote.entity';
import { CandidateEntity } from 'src/election/candidate.entity';


@Module({
  imports: [
    TypeOrmModule.forFeature([VoteEntity, CandidateEntity])
  ],
  controllers: [VoteController],
  providers: [VoteService],
  exports: [VoteService]

}) export class VoteModule { }
