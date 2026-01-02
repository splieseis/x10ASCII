/**
 * Tests for input validation
 */

import { describe, it, expect } from 'vitest';
import { isValidStyle, validateStyles, validateTableData } from './validation.js';

describe('isValidStyle', () => {
  it('should return true for valid console styles', () => {
    expect(isValidStyle('red')).toBe(true);
    expect(isValidStyle('bold')).toBe(true);
    expect(isValidStyle('bgGreen')).toBe(true);
  });

  it('should return true for special styles', () => {
    expect(isValidStyle('x10')).toBe(true);
    expect(isValidStyle('singleArrow')).toBe(true);
    expect(isValidStyle('doubleArrow')).toBe(true);
  });

  it('should return false for invalid styles', () => {
    expect(isValidStyle('invalid')).toBe(false);
    expect(isValidStyle('notastyle')).toBe(false);
  });
});

describe('validateStyles', () => {
  it('should return valid styles unchanged', () => {
    const result = validateStyles(['red', 'bold', 'x10']);
    expect(result).toEqual(['red', 'bold', 'x10']);
  });

  it('should filter out invalid styles', () => {
    const result = validateStyles(['red', 'invalid', 'bold']);
    expect(result).toEqual(['red', 'bold']);
  });

  it('should handle empty array', () => {
    const result = validateStyles([]);
    expect(result).toEqual([]);
  });
});

describe('validateTableData', () => {
  it('should accept valid table data', () => {
    const data = [
      { name: 'Alice', age: 30 },
      { name: 'Bob', age: 25 },
    ];
    expect(() => validateTableData(data)).not.toThrow();
  });

  it('should accept empty array', () => {
    expect(() => validateTableData([])).not.toThrow();
  });

  it('should throw for non-array', () => {
    expect(() => validateTableData('not an array')).toThrow(TypeError);
    expect(() => validateTableData(123)).toThrow(TypeError);
  });

  it('should throw for non-object rows', () => {
    expect(() => validateTableData([null])).toThrow(TypeError);
    expect(() => validateTableData(['string'])).toThrow(TypeError);
  });

  it('should throw for inconsistent row keys', () => {
    const data = [
      { name: 'Alice', age: 30 },
      { name: 'Bob', email: 'bob@example.com' }, // Different keys
    ];
    expect(() => validateTableData(data)).toThrow(Error);
  });
});
