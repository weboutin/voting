import { Entity, Column, PrimaryGeneratedColumn, Index } from 'typeorm';

@Entity('vote')
export class VoteEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'int',
    nullable: false,
    comment: '候选人id'
  })
  candidateId: number;

  @Column({
    type: 'int',
    nullable: false,
    comment: '选举id'
  })
  electionId: number;


  @Column({
    type: 'int',
    nullable: false,
    comment: '用户id'
  })
  userId: number;


}