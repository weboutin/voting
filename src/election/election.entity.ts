
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

export enum ElectionStatus {
  Created = 'created',
  Started = 'started',
  Ended = 'ended',
}

@Entity()
export class ElectionEntity {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  name: string;



  @Column({ nullable: true })
  startTime: Date;

  @Column({ nullable: true })
  endTime: Date;


  @Column({
    default: ElectionStatus.Created,
  })
  status: ElectionStatus;


  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createTime: Date;


}