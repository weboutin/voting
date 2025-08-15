import { Entity, Column, PrimaryGeneratedColumn, Index } from 'typeorm';

@Entity('user')
@Index(['idCard'])
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'varchar',
    length: 128,
    nullable: false,
    comment: '用户邮箱'
  })
  email: string;


  @Column({
    type: 'varchar',
    length: 18,
    nullable: false,
    comment: '用户身份证号码'
  })
  idCard: string;


  @Column({
    type: 'datetime',
    nullable: false,
    default: () => 'CURRENT_TIMESTAMP'
  })
  createdAt: Date;

}