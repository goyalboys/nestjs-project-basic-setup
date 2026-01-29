import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  UseInterceptors,
} from '@nestjs/common';
import { CreateCallDto } from '../dtos';
import { AppLogger } from '../../logger/logger.service';
import { C2cService } from '../service';
import { JwtAuthGuard } from '../../auth/auth.guard';
import { CurrentUser } from '../../decorators/current-user.decorator';
import { ResponseInterceptor } from '../../interceptors/response.interceptor';

interface AuthenticatedUser {
  id: string;
  token: string;
  client_id: number;
}
@Controller('v2')
// @UseInterceptors(ResponseInterceptor)
export class C2cController {
  constructor(
    private readonly logger: AppLogger,
    private readonly c2cService: C2cService,
  ) {
    this.logger.setContext(C2cController.name);
  }

  @Get('status')
  getStatus() {
    this.logger.log('Status check endpoint called');
    return {
      service: 'Call Manager',
      status: 'healthy',
      timestamp: new Date().toISOString(),
    };
  }

  @UseGuards(JwtAuthGuard)
  @Post('click_to_call')
  async clickToCallApi(
    @Body() body: CreateCallDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    const userId = user?.id;
    this.logger.log(
      `Received Click-to-Call request from user ${userId}: ${JSON.stringify(body)}`,
    );

    const callResult = await this.c2cService.dialCall(body.phoneNumber);
    this.logger.log(`Call successful for user ${userId}`);

    return {
      message: 'Call initiated successfully',
      userId,
      call: callResult,
    };
  }
}
