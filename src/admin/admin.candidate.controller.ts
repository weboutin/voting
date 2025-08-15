import { Controller, Post, Body } from '@nestjs/common';

import { CandidateService } from 'src/election/candidate.service';


//todo - adminGuard
@Controller('admin/candidate')
export class AdminCandidateController {
  constructor(
    private readonly candidateService: CandidateService
  ) { }


  async create(@Body("name") name: string) {
    return this.candidateService.createCandidate(name);
  }



}