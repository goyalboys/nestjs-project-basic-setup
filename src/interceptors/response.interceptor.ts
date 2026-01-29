/** @format */

import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Response } from 'express';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { X_TRACE_ID } from '../common/constants';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, unknown> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Record<string, unknown>>();

    const trace_id =
      (request?.headers?.[X_TRACE_ID] as string) ??
      (request?.body?.[X_TRACE_ID] as string) ??
      (request?.query?.[X_TRACE_ID] as string) ??
      randomUUID();

    return next.handle().pipe(
      map((data: T) => ({
        success: true,
        status: response.statusCode,
        // path: request.url,
        data,
        trace_id,
      })),
    );
  }
}
