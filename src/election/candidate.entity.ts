import { Entity, Column, ObjectId, PrimaryGeneratedColumn } from 'typeorm';


@Entity('candidates')
export class CandidateEntity {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    comment: '关联选举id'
  })
  electionId: number;

  @Column({
    comment: '候选人姓名'
  })
  name: string;

  @Column({
    comment: '得票数'
  })
  voteCount: number;
}