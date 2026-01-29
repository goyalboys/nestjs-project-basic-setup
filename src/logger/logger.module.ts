import { Module, Global } from '@nestjs/common';
import { AppLogger } from './logger.service';
import { WinstonModule } from 'nest-winston';
import { transports, format } from 'winston';

@Global()
@Module({
  imports: [
    WinstonModule.forRoot({
      transports: [
        new transports.Console({
          format: format.combine(
            format.timestamp(),
            format.ms(),
            format.colorize(),
            format.printf(({ timestamp, level, message, ms }) => {
              return `[${String(timestamp)}] [${String(level)}] [${String(ms)}] ${String(message)}`;
            }),
          ),
        }),
        new transports.File({
          filename: 'logs/error.log',
          level: 'error',
          format: format.combine(format.timestamp(), format.json()),
        }),
        new transports.File({
          filename: 'logs/combined.log',
          format: format.combine(format.timestamp(), format.json()),
        }),
      ],
    }),
  ],
  providers: [AppLogger],
  exports: [AppLogger],
})
export class LoggerModule {}
