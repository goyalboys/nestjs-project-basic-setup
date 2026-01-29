/** @format */
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { ConfigService } from '@nestjs/config';
import { JsonWebTokenError, TokenExpiredError } from 'jsonwebtoken';
import { AppLogger } from '../logger/logger.service';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly logger: AppLogger,
    private readonly configService: ConfigService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.getTokenFromHeader(request);

    if (!token) {
      this.logger.warn('Authorization token not found in request headers.');
      throw new UnauthorizedException(
        'Authorization token is missing. Please include a valid Bearer token in the Authorization header.',
      );
    }

    try {
      const decoded = this.jwtService.verify<{
        sub: string;
        client_id: number;
      }>(token, {
        secret: this.configService.get<string>('JWT_SECRET'),
      });

      if (!decoded?.sub) {
        this.logger.warn('Decoded JWT does not contain a subject (sub).');
        throw new UnauthorizedException(
          'Invalid token payload: subject (sub) claim is missing.',
        );
      }
      console.log(request);

      request.user = {
        id: decoded.sub,
        token,
        client_id: decoded.client_id,
      };

      return true;
    } catch (error) {
      if (error instanceof TokenExpiredError) {
        this.logger.warn('Authentication failed: token has expired.');
        throw new UnauthorizedException(
          'Session expired. Please log in again.',
        );
      } else if (error instanceof JsonWebTokenError) {
        this.logger.warn(
          `Authentication failed: invalid token. Reason: ${error instanceof Error ? error.message : 'Unknown error'}`,
        );
        throw new UnauthorizedException(
          'Invalid authentication token. Please verify your credentials.',
        );
      } else {
        this.logger.error(
          'Unexpected error during authentication',
          error instanceof Error ? error.stack : 'Unknown error',
        );
        throw new InternalServerErrorException(
          'An unexpected error occurred during authentication. Please try again later.',
        );
      }
    }
  }

  private getTokenFromHeader(request: Request): string | undefined {
    const authHeader = request.headers.authorization;

    if (!authHeader) return undefined;

    const [type, token] = authHeader.split(' ');

    return type === 'Bearer' ? token : undefined;
  }
}
