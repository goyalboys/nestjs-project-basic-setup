import { Module } from '@nestjs/common';
import { C2cController } from '../controller';
import { C2cService } from '../service';
import { JwtService } from '@nestjs/jwt';

@Module({
  controllers: [C2cController],
  providers: [C2cService, JwtService],
})
export class C2cModule {}
