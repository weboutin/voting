import { Module } from '@nestjs/common';
import { AdminCandidateController } from './admin.candidate.controller';
import { CandidateService } from '../election/candidate.service';
import { Admin } from 'typeorm';
import { AdminElectionController } from './admin.election.controller';
import { AdminVoteController } from './admin.vote.controller';
import { ElectionModule } from 'src/election/election.module';
import { VoteModule } from 'src/vote/vote.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CandidateEntity } from 'src/election/candidate.entity';
import { ElectionEntity } from 'src/election/election.entity';
import { VoteEntity } from 'src/vote/vote.entity';

@Module({
  imports: [
    ElectionModule,
    VoteModule,
    TypeOrmModule.forFeature([
      CandidateEntity,
      ElectionEntity,
      VoteEntity
    ]),
  ],
  controllers: [AdminCandidateController, AdminElectionController, AdminVoteController],

  providers: [CandidateService],
})

export class AdminModule { }