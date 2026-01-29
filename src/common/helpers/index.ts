/**
 * Sanitizes a phone number by removing all non-digit characters.
 */
export const sanitizePhoneNumber = (phoneNumber: string): string => {
  return phoneNumber.replace(/\D/g, '');
};

/**
 * Generates a unique call ID.
 */
export const generateCallId = (): string => {
  return `CALL-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
};

/**
 * Formats a duration in seconds to HH:MM:SS.
 */
export const formatDuration = (seconds: number): string => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map((v) => (v < 10 ? `0${v}` : v)).join(':');
};
