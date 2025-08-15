import { Injectable, Inject } from '@nestjs/common';
import { Redis } from 'ioredis';
import { Repository } from 'typeorm';
import { VoteEntity } from './vote.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CandidateEntity } from 'src/election/candidate.entity';



@Injectable()
export class VoteService {


  constructor(
    @Inject('REDIS_CLIENT')
    private readonly redisClient: Redis,


    @InjectRepository(VoteEntity)
    private readonly voteRepository: Repository<VoteEntity>,


    @InjectRepository(CandidateEntity)
    private readonly candidateRepository: Repository<CandidateEntity>,



  ) { }


  async vote(candidateId: number, electionId: number, userId: number) {
  
    const REDIS_KEY = `vote:${electionId}:${candidateId}`;

    const isVoted = await this.redisClient.sismember(REDIS_KEY, userId.toString());
    if (isVoted) {
      throw new Error('您已投票');
    }

    await this.redisClient.sadd(REDIS_KEY, userId.toString())

    await this.voteRepository.save({
      candidateId,
      electionId,
      userId
    })

    await this.candidateRepository.increment({ id: candidateId }, 'voteCount', 1);
    const sum = await this.redisClient.scard(REDIS_KEY);

    return sum;
  }

  async getCandidateVote(candidateId: number, electionId: number) {
    const REDIS_KEY = `vote:${electionId}:${candidateId}`;
    const sum = await this.redisClient.scard(REDIS_KEY);
    return sum;
  }

  async getCandidateVoteUserInfo(candidateId: number, electionId: number, page: number, pageSize: number) {
    const [list, count] = await this.voteRepository.findAndCount({

      where: {
        candidateId,
        electionId
      },
      skip: (page - 1) * pageSize,
      take: pageSize
    })
    return {
      list,
      count,
      page,
      totalPages: Math.ceil(count / pageSize),
    };
  }
}