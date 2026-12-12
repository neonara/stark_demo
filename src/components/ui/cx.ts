export const cx = (...a: unknown[]): string => a.flat().filter(Boolean).join(' ');
