import { Injectable } from '@nestjs/common';
import CircuitBreaker from 'opossum';
import { AppLogger } from '../logger/logger.service';

@Injectable()
export class CircuitBreakerService {
  constructor(private readonly logger: AppLogger) {
    this.logger.setContext(CircuitBreakerService.name);
  }

  wrap<T>(
    action: (...args: unknown[]) => Promise<T>,
    options: CircuitBreaker.Options = {},
  ): CircuitBreaker<unknown[], T> {
    const breaker = new CircuitBreaker(action, {
      timeout: 3000,
      errorThresholdPercentage: 50,
      resetTimeout: 30000,
      ...options,
    });

    breaker.on('open', () => {
      this.logger.warn(
        'Circuit Breaker OPEN: The service is currently unavailable.',
      );
    });

    breaker.on('halfOpen', () => {
      this.logger.log('Circuit Breaker HALF_OPEN: Testing the service again.');
    });

    breaker.on('close', () => {
      this.logger.log(
        'Circuit Breaker CLOSED: The service is back up and running.',
      );
    });

    breaker.fallback(() => {
      this.logger.error('Circuit Breaker FALLBACK: Executing fallback logic.');
      return null as never;
    });

    return breaker;
  }
}
