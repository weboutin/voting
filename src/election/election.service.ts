import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ElectionEntity, ElectionStatus } from './election.entity';
import { CandidateEntity } from './candidate.entity';
import { Redis } from 'ioredis';




@Injectable()
export class ElectionService {

  constructor(
    @InjectRepository(ElectionEntity)
    private readonly electionRepository: Repository<ElectionEntity>,

    @InjectRepository(CandidateEntity)
    private readonly candidateRepository: Repository<CandidateEntity>,

    @Inject('REDIS_CLIENT')
    private readonly redisClient: Redis,

  ) {

  }


  /**
   * 创建投票
   */
  async create(name: string) {
    const newElection = this.electionRepository.create({
      name,
    });
    return this.electionRepository.save(newElection);
  }

  /**
   * 启动投票
   */
  async start(id: number) {
    const election = await this.electionRepository.findOne({
      where: {
        id,
        status: ElectionStatus.Created,
      },
    });
    if (!election) {
      throw new Error('投票不存在');
    }
    const count = await this.candidateRepository.count({
      where: {
        electionId: id,
      },
    });
    if (count < 2) {
      throw new Error('投票候选人不足，无法启动投票');
    }

    election.status = ElectionStatus.Started;
    election.startTime = new Date();
    return this.electionRepository.save(election);
  }


  /**
   * 结束投票
   */
  async end(id: number) {
    const election = await this.electionRepository.findOne({
      where: {
        id,
        status: ElectionStatus.Started,
      },
    });
    if (!election) {
      throw new Error('投票不存在');
    }
    election.status = ElectionStatus.Ended;
    election.endTime = new Date();

    return this.electionRepository.save(election);
  }

  /**
   * 计算选票结果
   */
  async getResult(electionId: number, page = 1, pageSize = 10) {
    const skip = (page - 1) * pageSize;
    const [list, total] = await this.candidateRepository.findAndCount({
      where: {
        electionId,
      },
      order: {
        voteCount: 'DESC',
      },
      skip,
      take: pageSize,
    });
    return {
      list,
      total,
      page,
      totalPages: Math.ceil(total / pageSize),
    };
  }
}