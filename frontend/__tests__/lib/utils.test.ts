import { describe, it, expect } from 'vitest';
import { cn } from '../../lib/utils';

describe('Utility Functions', () => {
  describe('cn', () => {
    it('should merge class names', () => {
      expect(cn('px-2', 'py-1')).toBe('px-2 py-1');
    });

    it('should resolve conflicting tailwind classes', () => {
      expect(cn('px-2', 'px-4')).toBe('px-4');
    });

    it('should ignore falsy values', () => {
      expect(cn('text-sm', false && 'hidden', undefined, 'font-bold')).toBe('text-sm font-bold');
    });
  });
});
