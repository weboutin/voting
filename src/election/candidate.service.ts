import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CandidateEntity } from './candidate.entity';

@Injectable()
export class CandidateService {
  constructor(
    @InjectRepository(CandidateEntity)
    private candidateRepository: Repository<CandidateEntity>,
  ) { }

  /**
   * 新增候选人
   */
  async createCandidate(name: string) {
    const candidate = this.candidateRepository.create({
      name
    });
    return this.candidateRepository.save(candidate);
  }
}