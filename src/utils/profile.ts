export const yearsSince = (startYear: number, now: Date = new Date()): number =>
  now.getFullYear() - startYear;

export const mailto = (email: string): string => `mailto:${email}`;
