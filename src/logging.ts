/**
 * Console logging utilities with styling
 */

import type { Style, TableRow, ColumnStyles } from './types.js';
import { toAscii } from './ascii.js';
import { getStyleCodes, styleString, RESET_CODE } from './styles.js';
import { validateStyles, validateTableData, validateColumnStyles } from './validation.js';

/**
 * Log a styled message to the console
 *
 * @param message - The message to log
 * @param styles - Array of style names to apply
 *
 * @example
 * ```ts
 * log('Error occurred', ['red', 'bold']);
 * log('Success!', ['x10', 'green']);
 * ```
 */
export function log(message: string, styles: Style[] = []): void {
  if (typeof message !== 'string') {
    throw new TypeError(`[console-banner] log() expects a string, received: ${typeof message}`);
  }

  const validatedStyles = validateStyles(styles);
  let output = message;

  // Apply x10 transformation if requested
  if (validatedStyles.includes('x10')) {
    output = toAscii(message);
  }

  // Apply styling
  const styleCodes = getStyleCodes(validatedStyles);
  const styledOutput = `${styleCodes}${output}${RESET_CODE}`;

  console.log(styledOutput);
}

/**
 * Log a test marker with optional line number
 *
 * @param number - Line number or identifier
 * @param styles - Array of style names (defaults to x10, red, doubleArrow)
 *
 * @example
 * ```ts
 * test(1); // Logs "===) TEST 1 (==="
 * test(42, ['x10', 'blue', 'singleArrow']);
 * ```
 */
export function test(number: number = 0, styles: Style[] = ['x10', 'red', 'doubleArrow']): void {
  if (typeof number !== 'number' || !Number.isFinite(number)) {
    throw new TypeError(
      `[console-banner] test() expects a finite number, received: ${typeof number}`
    );
  }
  logTextWithNumber('TEST', number, validateStyles(styles));
}

/**
 * Log a HERE marker with optional line number
 *
 * @param number - Line number or identifier
 * @param styles - Array of style names (defaults to x10, green, doubleArrow)
 *
 * @example
 * ```ts
 * here(); // Logs "===) HERE 0 (==="
 * here(42, ['yellow', 'bold']);
 * ```
 */
export function here(number: number = 0, styles: Style[] = ['x10', 'green', 'doubleArrow']): void {
  if (typeof number !== 'number' || !Number.isFinite(number)) {
    throw new TypeError(
      `[console-banner] here() expects a finite number, received: ${typeof number}`
    );
  }
  logTextWithNumber('HERE', number, validateStyles(styles));
}

/**
 * Internal function to log text with a number and arrow styling
 */
function logTextWithNumber(text: string, number: number, styles: Style[]): void {
  let formattedText: string;

  if (styles.includes('noArrow')) {
    formattedText = `${text} ${number}`;
  } else if (styles.includes('doubleArrow')) {
    formattedText = `===) ${text} ${number} (===`;
  } else if (styles.includes('singleArrow')) {
    formattedText = `---> ${text} ${number} <---`;
  } else {
    formattedText = `${text} ${number}`;
  }

  log(formattedText, styles);
}

/**
 * Log a styled table to the console
 *
 * @param data - Array of objects representing table rows
 * @param columnStyles - Array of style arrays for each column
 *
 * @example
 * ```ts
 * const data = [
 *   { name: 'John', age: 30 },
 *   { name: 'Jane', age: 25 }
 * ];
 * const styles = [['bold', 'green'], ['cyan']];
 * table(data, styles);
 * ```
 */
export function table(data: TableRow[], columnStyles: ColumnStyles): void {
  // Validate input
  validateTableData(data);

  if (data.length === 0) {
    return;
  }

  // Get headers from first row (guaranteed to exist after validation)
  const firstRow = data[0]!;

  const headers = Object.keys(firstRow).map((key) => key.charAt(0).toUpperCase() + key.slice(1));

  // Convert all values to strings
  const stringData = data.map((row) =>
    Object.entries(row).map(([, value]) => (typeof value === 'string' ? value : value.toString()))
  );

  // Validate column styles
  validateColumnStyles(headers.length, columnStyles);

  // Calculate column widths
  const columnWidths = headers.map((header, i) => {
    const dataWidth = Math.max(...stringData.map((row) => row[i]?.length ?? 0));
    return Math.max(header.length, dataWidth);
  });

  // Print headers
  const headerRow = headers.map((header, i) => header.padEnd(columnWidths[i] ?? 0, ' ')).join('\t');
  console.log(headerRow);

  // Print data rows
  for (const row of stringData) {
    const rowStr = row
      .map((cell, i) => {
        const paddedCell = cell.padEnd(columnWidths[i] ?? 0, ' ');
        const styles = columnStyles[i] ?? [];
        return styleString(paddedCell, styles);
      })
      .join('\t');
    console.log(rowStr);
  }
}
