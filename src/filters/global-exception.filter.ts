import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger
} from '@nestjs/common';
import { Request, Response } from 'express';

const logger = new Logger("GlobalExceptionFilter")

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // 默认响应格式
    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    // 处理 HttpException（如 BadRequestException）
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      message = exception.getResponse()['message'] || exception.message;
    }
    // 处理其他错误（如 TypeORM 错误）
    else if (exception instanceof Error) {
      message = exception.message;
    }

    // 返回统一格式的响应
    response.status(status).json({
      code: status,
      message: message,
      data: {}
    });

    // 可选：记录错误日志
    if (status !== HttpStatus.NOT_FOUND) {
      logger.error(`[${new Date().toISOString()}] 错误路径: ${request.url}`, exception);
    }
  }
}