import { describe, expect, it } from 'vitest';
import { formatRelativeTime } from './time.js';

describe('formatRelativeTime', () => {
  const now = new Date('2026-08-04T12:00:00.000Z').getTime();

  it('formats recent and older activity in human language', () => {
    expect(formatRelativeTime('2026-08-04T11:58:00.000Z', now)).toBe('2 minutes ago');
    expect(formatRelativeTime('2026-08-03T12:00:00.000Z', now)).toBe('yesterday');
  });
});
