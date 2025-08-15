import { Controller, Get, UseGuards, Request, Body, Post } from '@nestjs/common';

import { VoteService } from './vote.service';

@Controller('vote')
export class VoteController {
  constructor(private readonly voteService: VoteService) { }


  /**
   * 发起投票
   */
  // @UseGuards(UseGuards)
  @Post()
  async vote(@Request() req,
    @Body('candidateId') candidateId: number,
    @Body('electionId') electionId: number
  ) {
    const userId = 2;
    const sum = await this.voteService.vote(candidateId, electionId, userId);
    return {
      sum
    }
  }
}