/**
 * ANSI escape codes for console styling
 */

import type { ConsoleStyle } from './types.js';

/**
 * Map of style names to ANSI escape codes
 */
export const consoleStyles: Record<ConsoleStyle, string> = {
  // Text styles
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  italic: '\x1b[3m',
  underline: '\x1b[4m',
  blink: '\x1b[5m',
  rapidBlink: '\x1b[6m',
  reverse: '\x1b[7m',
  conceal: '\x1b[8m',
  crossedOut: '\x1b[9m',
  doubleUnderline: '\x1b[21m',
  // Foreground colors
  black: '\x1b[30m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  // Background colors
  bgBlack: '\x1b[40m',
  bgRed: '\x1b[41m',
  bgGreen: '\x1b[42m',
  bgYellow: '\x1b[43m',
  bgBlue: '\x1b[44m',
  bgMagenta: '\x1b[45m',
  bgCyan: '\x1b[46m',
  bgWhite: '\x1b[47m',
};

/**
 * ANSI reset code to clear all styles
 */
export const RESET_CODE = '\x1b[0m';

/**
 * Get ANSI escape codes for given style names
 */
export function getStyleCodes(styles: string[]): string {
  return styles
    .map((style) => consoleStyles[style as ConsoleStyle] || '')
    .join('');
}

/**
 * Apply styles to a string
 */
export function styleString(text: string, styles: string[]): string {
  const styleCodes = getStyleCodes(styles);
  return `${styleCodes}${text}${RESET_CODE}`;
}
