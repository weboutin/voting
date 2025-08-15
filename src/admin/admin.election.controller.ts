import { Controller, Post, Body, Get, Query } from '@nestjs/common';

import { ElectionService } from 'src/election/election.service';



//todo - adminGuard
@Controller('admin/election')
export class AdminElectionController {
  constructor(
    private readonly electionService: ElectionService
  ) { }

  @Post('start')
  async start(@Body("id") id: number) {
    return this.electionService.start(id);
  }

  @Post('end')
  async end(@Body("id") id: number) {
    return this.electionService.end(id);
  }

  @Get('result')
  async getResult(
    @Body("electionId") electionId: number,
    @Query('page') page: number,
    @Query('pageSize') pageSize: number
  ) {
    return this.electionService.getResult(electionId, page, pageSize);
  }

}