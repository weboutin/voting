import { Controller, Post, Body, Get, Param, Query } from '@nestjs/common';

import { VoteService } from 'src/vote/vote.service';


//todo - adminGuard
@Controller('admin/vote')
export class AdminVoteController {
  constructor(
    private readonly voteService: VoteService
  ) { }


  // 获取某候选人某场投票票数
  @Get('/election/:electionId/candidate/:candidateId')
  async getCandidateVote(@Param('candidateId') candidateId: number, @Param('electionId') electionId: number) {
    return this.voteService.getCandidateVote(candidateId, electionId);
  }

  // 分页获取某候选人某场投票人
  async getCandidateVoteUserInfo(
    @Param('candidateId') candidateId: number,
    @Param('electionId') electionId: number,
    @Query('page') page: number,
    @Query('pageSize') pageSize: number
  ) {
    return this.voteService.getCandidateVoteUserInfo(candidateId, electionId, page, pageSize);
  }



}