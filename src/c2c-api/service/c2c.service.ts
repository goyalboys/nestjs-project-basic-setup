import { Injectable } from '@nestjs/common';
import CircuitBreaker from 'opossum';
import { CircuitBreakerService } from '../../circuit-breaker/circuit-breaker.service';
import { AppLogger } from '../../logger/logger.service';
import { CallStatus, TELEPHONY_ERRORS } from '../../common/constants';
import { generateCallId, sanitizePhoneNumber } from '../../common/helpers';

@Injectable()
export class C2cService {
  private dialCallBreaker: CircuitBreaker<unknown[], unknown>;

  constructor(
    private readonly circuitBreakerService: CircuitBreakerService,
    private readonly logger: AppLogger,
  ) {
    this.logger.setContext(C2cService.name);

    // Initialize the breaker for dialing calls
    this.dialCallBreaker = this.circuitBreakerService.wrap(
      (phoneNumber: unknown) =>
        this.simulateExternalDial(phoneNumber as string),
      {
        errorThresholdPercentage: 50,
        resetTimeout: 10000,
      },
    );
  }

  async dialCall(phoneNumber: string) {
    const sanitizedNumber = sanitizePhoneNumber(phoneNumber);
    this.logger.log(`Dialing call to ${sanitizedNumber}...`);
    try {
      const result = await this.dialCallBreaker.fire(sanitizedNumber);
      return result;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.error(`Circuit breaker error: ${message}`);
      throw error;
    }
  }

  private simulateExternalDial(
    phoneNumber: string,
  ): Promise<Record<string, unknown>> {
    return new Promise((resolve, reject) => {
      // Simulate API delay
      setTimeout(() => {
        // Simulate periodic failure
        if (Math.random() > 0.8) {
          return reject(new Error(TELEPHONY_ERRORS.SERVICE_DOWN));
        }

        // Dummy call data using helpers and constants
        const callId = generateCallId();
        const callData = {
          callId: callId,
          phoneNumber,
          status: CallStatus.CONNECTED,
          duration: '00:05:23',
          timestamp: new Date().toISOString(),
          agentId: `AGENT-001`,
          transcription: 'Dummy call transcription data',
          recording: {
            url: `https://example.com/recordings/${callId}.mp3`,
            duration: '5m 23s',
          },
          callMetrics: {
            quality: 'excellent',
            bandwidth: '64 kbps',
            latency: '45ms',
          },
        };

        this.logger.log(
          `Call successfully connected to ${phoneNumber}. Call ID: ${callData.callId}`,
        );
        resolve(callData);
      }, 1000);
    });
  }
}
