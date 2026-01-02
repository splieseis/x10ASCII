/**
 * Optimized character map for O(1) lookup
 * Replaces the giant if-else chain from the original implementation
 */

import type { CharacterRenderer } from './types.js';
import * as letters from './renderers/letters.js';
import * as numbers from './renderers/numbers.js';
import * as symbols from './renderers/symbols.js';

/**
 * Map of characters to their ASCII art renderers
 * Using Map for O(1) lookup performance
 */
export const characterMap = new Map<string, CharacterRenderer>([
  // Letters
  ['A', letters.a],
  ['B', letters.b],
  ['C', letters.c],
  ['D', letters.d],
  ['E', letters.e],
  ['F', letters.f],
  ['G', letters.g],
  ['H', letters.h],
  ['I', letters.i],
  ['J', letters.j],
  ['K', letters.k],
  ['L', letters.l],
  ['M', letters.m],
  ['N', letters.n],
  ['O', letters.o],
  ['P', letters.p],
  ['Q', letters.q],
  ['R', letters.r],
  ['S', letters.s],
  ['T', letters.t],
  ['U', letters.u],
  ['V', letters.v],
  ['W', letters.w],
  ['X', letters.x],
  ['Y', letters.y],
  ['Z', letters.z],

  // Numbers
  ['0', numbers.zero],
  ['1', numbers.one],
  ['2', numbers.two],
  ['3', numbers.three],
  ['4', numbers.four],
  ['5', numbers.five],
  ['6', numbers.six],
  ['7', numbers.seven],
  ['8', numbers.eight],
  ['9', numbers.nine],

  // Symbols
  ['.', symbols.dot],
  ['_', symbols.underscore],
  ['-', symbols.dash],
  ['!', symbols.exclamationMark],
  ['?', symbols.questionMark],
  ['/', symbols.slash],
  ['\\', symbols.backslash],
  ['(', symbols.leftBrace],
  [')', symbols.rightBrace],
  ['%', symbols.percent],
  ['$', symbols.dollar],
  ['+', symbols.plus],
  ["'", symbols.singleQuote],
  ['"', symbols.doubleQuote],
  ['@', symbols.atSign],
  ['=', symbols.equalSign],
  ['[', symbols.leftSquareBracket],
  [']', symbols.rightSquareBracket],
  ['<', symbols.lessThan],
  ['>', symbols.greaterThan],
]);

/**
 * Get the renderer for a character (with fallback to space)
 */
export function getRenderer(char: string): CharacterRenderer {
  return characterMap.get(char) ?? symbols.space;
}

/**
 * Check if a character is supported
 */
export function isSupported(char: string): boolean {
  return characterMap.has(char) || char === ' ' || char === '\n';
}

/**
 * Get list of all supported characters
 */
export function getSupportedCharacters(): string[] {
  return Array.from(characterMap.keys()).sort();
}
