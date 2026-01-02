/**
 * Input validation utilities
 */

import type { Style } from './types.js';
import { consoleStyles } from './styles.js';

/**
 * Validate if a style name is valid
 */
export function isValidStyle(style: string): style is Style {
  const validStyles = new Set([
    ...Object.keys(consoleStyles),
    'x10',
    'noArrow',
    'singleArrow',
    'doubleArrow',
  ]);
  return validStyles.has(style);
}

/**
 * Filter out invalid styles and warn about them
 */
export function validateStyles(styles: string[]): Style[] {
  const validStyles: Style[] = [];
  const invalidStyles: string[] = [];

  for (const style of styles) {
    if (isValidStyle(style)) {
      validStyles.push(style);
    } else {
      invalidStyles.push(style);
    }
  }

  if (invalidStyles.length > 0 && process.env.NODE_ENV !== 'test') {
    console.warn(`[console-banner] Warning: Invalid styles ignored: ${invalidStyles.join(', ')}`);
  }

  return validStyles;
}

/**
 * Validate table data input
 */
export function validateTableData(data: unknown): void {
  if (!Array.isArray(data)) {
    throw new TypeError('[console-banner] Table data must be an array. Received: ' + typeof data);
  }

  if (data.length === 0) {
    return; // Empty array is valid, just returns early
  }

  const firstRow = data[0] as unknown;
  if (typeof firstRow !== 'object' || firstRow === null) {
    throw new TypeError(
      '[console-banner] Table rows must be objects. Received: ' + typeof firstRow
    );
  }

  // Check all rows have the same keys
  const expectedKeys = Object.keys(firstRow as Record<string, unknown>).sort();
  for (let i = 1; i < data.length; i++) {
    const row = data[i] as unknown;
    if (typeof row !== 'object' || row === null) {
      throw new TypeError(
        `[console-banner] Table row at index ${i} must be an object. Received: ${typeof row}`
      );
    }

    const rowKeys = Object.keys(row as Record<string, unknown>).sort();
    if (JSON.stringify(rowKeys) !== JSON.stringify(expectedKeys)) {
      throw new Error(
        `[console-banner] All table rows must have the same keys. Row ${i} has different keys.`
      );
    }
  }
}

/**
 * Validate column styles match table columns
 */
export function validateColumnStyles(columnCount: number, columnStyles: unknown[][]): void {
  if (columnStyles.length !== columnCount) {
    console.warn(
      `[console-banner] Warning: Expected ${columnCount} column styles but got ${columnStyles.length}. Missing columns will use default styling.`
    );
  }
}
