import { Injectable, ConsoleLogger, Scope, Inject } from '@nestjs/common';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import type { Logger } from 'winston';

@Injectable({ scope: Scope.TRANSIENT })
export class AppLogger extends ConsoleLogger {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private readonly winstonLogger: Logger,
  ) {
    super();
  }

  error(message: unknown, stack?: string, context?: string) {
    const logInfo: Record<string, unknown> =
      typeof message === 'string'
        ? { message }
        : (message as Record<string, unknown>);

    this.winstonLogger.error(
      (logInfo.message as string) || 'No message provided',
      {
        ...logInfo,
        stack,
        context: context || this.context,
      },
    );
    super.error(message, stack, context);
  }

  log(message: unknown, context?: string) {
    const logInfo: Record<string, unknown> =
      typeof message === 'string'
        ? { message }
        : (message as Record<string, unknown>);

    this.winstonLogger.info(
      (logInfo.message as string) || 'No message provided',
      {
        ...logInfo,
        context: context || this.context,
      },
    );
    super.log(message, context);
  }

  warn(message: unknown, context?: string) {
    const logInfo: Record<string, unknown> =
      typeof message === 'string'
        ? { message }
        : (message as Record<string, unknown>);

    this.winstonLogger.warn(
      (logInfo.message as string) || 'No message provided',
      {
        ...logInfo,
        context: context || this.context,
      },
    );
    super.warn(message, context);
  }

  debug(message: unknown, context?: string) {
    const logInfo: Record<string, unknown> =
      typeof message === 'string'
        ? { message }
        : (message as Record<string, unknown>);

    this.winstonLogger.debug(
      (logInfo.message as string) || 'No message provided',
      {
        ...logInfo,
        context: context || this.context,
      },
    );
    super.debug(message, context);
  }

  verbose(message: unknown, context?: string) {
    const logInfo: Record<string, unknown> =
      typeof message === 'string'
        ? { message }
        : (message as Record<string, unknown>);

    this.winstonLogger.verbose(
      (logInfo.message as string) || 'No message provided',
      {
        ...logInfo,
        context: context || this.context,
      },
    );
    super.verbose(message, context);
  }
}
