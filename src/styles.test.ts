/**
 * Tests for styling functionality
 */

import { describe, it, expect } from 'vitest';
import { getStyleCodes, styleString, RESET_CODE } from './styles.js';

describe('getStyleCodes', () => {
  it('should return ANSI codes for valid styles', () => {
    const result = getStyleCodes(['red', 'bold']);
    expect(result).toContain('\x1b[');
    expect(result.length).toBeGreaterThan(0);
  });

  it('should handle empty array', () => {
    const result = getStyleCodes([]);
    expect(result).toBe('');
  });

  it('should ignore invalid styles', () => {
    const result = getStyleCodes(['invalid', 'red']);
    expect(result).toContain('\x1b[31m');
  });

  it('should combine multiple styles', () => {
    const result = getStyleCodes(['red', 'bold', 'underline']);
    expect(result.length).toBeGreaterThan(0);
  });
});

describe('styleString', () => {
  it('should wrap text with style codes', () => {
    const result = styleString('Hello', ['red']);
    expect(result).toContain('Hello');
    expect(result).toContain('\x1b[');
    expect(result).toContain(RESET_CODE);
  });

  it('should handle empty styles', () => {
    const result = styleString('Hello', []);
    expect(result).toBe(`Hello${RESET_CODE}`);
  });

  it('should handle multiple styles', () => {
    const result = styleString('Hello', ['red', 'bold']);
    expect(result).toContain('Hello');
    expect(result.startsWith('\x1b[')).toBe(true);
    expect(result.endsWith(RESET_CODE)).toBe(true);
  });
});
