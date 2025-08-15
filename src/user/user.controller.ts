import { HttpException, Controller, Put, Post, Get, Request, UseGuards, Body, UsePipes, Query, Res, Req, UseInterceptors, HttpCode, Logger } from '@nestjs/common';
import { UserService } from './user.service';
import { UserGuard } from './user.guard';
import { JwtService } from '@nestjs/jwt';


@Controller({
  path: 'user'
})
export class UserController {

  private readonly logger = new Logger(UserController.name)

  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) { }

  /**
   * 普通用户验证身份
   */
  async getOrRegister(@Body() body: { email: string, idCard: string }) {
    const user = await this.userService.getOrRegister(body.email, body.idCard);
    const payload = { userId: user.id };
    const token = this.jwtService.sign(payload);
    return { token };
  }

}