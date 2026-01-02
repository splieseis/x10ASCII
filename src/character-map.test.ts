/**
 * Tests for character mapping
 */

import { describe, it, expect } from 'vitest';
import { getRenderer, isSupported, getSupportedCharacters } from './character-map.js';
import * as symbols from './renderers/symbols.js';

describe('getRenderer', () => {
  it('should return renderer for supported character', () => {
    const renderer = getRenderer('A');
    expect(renderer).toBeTypeOf('function');
  });

  it('should return space renderer for unsupported character', () => {
    const renderer = getRenderer('#');
    expect(renderer).toBe(symbols.space);
  });

  it('should handle all letters', () => {
    for (let i = 65; i <= 90; i++) {
      const char = String.fromCharCode(i);
      const renderer = getRenderer(char);
      expect(renderer).toBeTypeOf('function');
    }
  });

  it('should handle all numbers', () => {
    for (let i = 0; i <= 9; i++) {
      const renderer = getRenderer(i.toString());
      expect(renderer).toBeTypeOf('function');
    }
  });
});

describe('isSupported', () => {
  it('should return true for supported characters', () => {
    expect(isSupported('A')).toBe(true);
    expect(isSupported('0')).toBe(true);
    expect(isSupported('!')).toBe(true);
    expect(isSupported(' ')).toBe(true);
    expect(isSupported('\n')).toBe(true);
  });

  it('should return false for unsupported characters', () => {
    expect(isSupported('#')).toBe(false);
    expect(isSupported('~')).toBe(false);
    expect(isSupported('&')).toBe(false);
  });
});

describe('getSupportedCharacters', () => {
  it('should return array of supported characters', () => {
    const chars = getSupportedCharacters();
    expect(Array.isArray(chars)).toBe(true);
    expect(chars.length).toBeGreaterThan(0);
  });

  it('should include letters', () => {
    const chars = getSupportedCharacters();
    expect(chars).toContain('A');
    expect(chars).toContain('Z');
  });

  it('should include numbers', () => {
    const chars = getSupportedCharacters();
    expect(chars).toContain('0');
    expect(chars).toContain('9');
  });

  it('should return sorted array', () => {
    const chars = getSupportedCharacters();
    const sorted = [...chars].sort();
    expect(chars).toEqual(sorted);
  });
});
