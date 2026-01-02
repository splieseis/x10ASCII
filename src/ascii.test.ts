/**
 * Tests for ASCII art conversion
 */

import { describe, it, expect } from 'vitest';
import { toAscii } from './ascii.js';

describe('toAscii', () => {
  it('should convert simple text to ASCII art', () => {
    const result = toAscii('A');
    expect(result).toContain('_____');
    expect(result.split('\n')).toHaveLength(6);
  });

  it('should handle lowercase by converting to uppercase', () => {
    const lower = toAscii('a');
    const upper = toAscii('A');
    expect(lower).toBe(upper);
  });

  it('should handle numbers', () => {
    const result = toAscii('123');
    expect(result).toBeTruthy();
    expect(result.split('\n')).toHaveLength(6);
  });

  it('should handle symbols', () => {
    const result = toAscii('!?.');
    expect(result).toBeTruthy();
    expect(result.split('\n')).toHaveLength(6);
  });

  it('should handle spaces with double spacing', () => {
    const result = toAscii('A B');
    expect(result).toContain(' ');
  });

  it('should handle newlines', () => {
    const result = toAscii('A\nB');
    const lines = result.split('\n');
    expect(lines.length).toBeGreaterThan(6);
  });

  it('should handle mixed content', () => {
    const result = toAscii('Test123!');
    expect(result).toBeTruthy();
    expect(result.split('\n')).toHaveLength(6);
  });

  it('should handle unsupported characters by using space', () => {
    const result = toAscii('A#B'); // # is not supported
    expect(result).toBeTruthy();
  });

  it('should produce consistent output', () => {
    const result1 = toAscii('HELLO');
    const result2 = toAscii('HELLO');
    expect(result1).toBe(result2);
  });
});
