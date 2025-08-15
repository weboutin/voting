// 创建异常过滤器
import { ExceptionFilter, Catch, ArgumentsHost, BadRequestException } from '@nestjs/common';
import { ValidationError } from 'class-validator';

@Catch(BadRequestException)
export class ValidationExceptionFilter implements ExceptionFilter {
  catch(exception: BadRequestException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const data = exception.getResponse() as {
      message: string[],
      error: string,
      statusCode: number,
    }
    
    response.status(400).json({
      code: 400,
      message: '参数错误',
      data: data.message
    });
  }
}