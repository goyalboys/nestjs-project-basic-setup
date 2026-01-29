/** @format */

import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response, Request } from 'express';
import { randomUUID } from 'crypto';
import { X_TRACE_ID } from '../constants';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse =
      exception instanceof HttpException ? exception.getResponse() : null;

    const message =
      typeof exceptionResponse === 'object' && exceptionResponse !== null
        ? (exceptionResponse as Record<string, unknown>).message ||
          (exceptionResponse as Record<string, unknown>).error ||
          'Internal server error'
        : exception instanceof Error
          ? exception.message
          : 'Internal server error';

    const trace_id =
      (request?.headers?.[X_TRACE_ID] as string) ??
      (request?.body as Record<string, unknown>)?.[X_TRACE_ID] ??
      (request?.query as Record<string, unknown>)?.[X_TRACE_ID] ??
      randomUUID();

    response.status(status).json({
      success: false,
      status,
      message,
      trace_id,
    });
  }
}
