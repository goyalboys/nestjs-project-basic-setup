import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { C2cModule } from './c2c-api/module';
// import { MysqlModule } from './mysql/mysql.module';
// import { MongoModule } from './mongo/mongo.module';
import { LoggerModule } from './logger/logger.module';
import { CircuitBreakerModule } from './circuit-breaker/circuit-breaker.module';
// import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    // MysqlModule,
    // MongoModule,
    LoggerModule,
    CircuitBreakerModule,
    // AuthModule,
    C2cModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
