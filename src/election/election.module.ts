import { Module } from '@nestjs/common';
import { ElectionService } from './election.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ElectionEntity } from './election.entity';
import { CandidateEntity } from './candidate.entity';
import { CandidateService } from './candidate.service';


@Module({
  imports: [
    TypeOrmModule.forFeature([ElectionEntity, CandidateEntity])
  ],
  controllers: [],
  providers: [ElectionService, CandidateService],
  exports: [ElectionService, CandidateService]

})

export class ElectionModule { }