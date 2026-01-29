export const DATABASE_CONNECTION = 'DATABASE_CONNECTION';

export const CallStatus = {
  CONNECTED: 'connected',
  DISCONNECTED: 'disconnected',
  BUSY: 'busy',
  FAILED: 'failed',
  NO_ANSWER: 'no_answer',
};

export const CIRUIT_BREAKER_CONFIG = {
  ERROR_THRESHOLD: 50,
  RESET_TIMEOUT: 10000,
  TIMEOUT: 3000,
};

export const TELEPHONY_ERRORS = {
  SERVICE_DOWN: 'External Telephony Service is DOWN',
  CALL_FAILED: 'CALL_FAILED',
};

export const X_TRACE_ID = 'x-trace-id';
