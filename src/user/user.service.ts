// 移除未使用的 HttpStatus
import { Injectable, HttpException, Logger, forwardRef, Inject } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { Repository, In, Equal } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService {

  constructor(

    private readonly jwtService: JwtService,

    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,

  ) {
  }

  /**
   * 登记邮箱和验证相关身份证号码
   */
  async getOrRegister(email: string, idCard: string) {

    const HK_ID_REGEX = /^[A-Z]{1,2}\d{6}$\d$$/;
    const isValid = HK_ID_REGEX.test(idCard);

    if (!isValid) {
      throw new Error('身份证号码格式错误');
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const isEmailValid = emailRegex.test(email);
    if (!isEmailValid) {
      throw new Error('邮箱格式错误');
    }

    const existingUserByIdCard = await this.userRepository.findOne({
      where: {
        idCard: Equal(idCard)
      },
    });

    if (existingUserByIdCard && existingUserByIdCard.email == email) {
      return existingUserByIdCard
    }

    if (existingUserByIdCard && existingUserByIdCard.email != email) {
      throw new Error('身份证号码已被注册');
    }

    const user = this.userRepository.create({
      email,
      idCard,
    });

    return this.userRepository.save(user);
  }

}
