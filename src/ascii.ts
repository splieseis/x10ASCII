/**
 * Core ASCII art conversion functionality
 */

import type { AsciiArtArray } from './types.js';
import { getRenderer } from './character-map.js';
import * as symbols from './renderers/symbols.js';

/**
 * Create a new empty ASCII art array
 */
function createAsciiArtArray(): AsciiArtArray {
  return [[], [], [], [], [], []];
}

/**
 * Convert ASCII art array to string
 */
function asciiArrayToString(art: AsciiArtArray): string {
  return art.map((row) => row.join('')).join('\n');
}

/**
 * Convert a string to ASCII art banner
 *
 * @param text - The text to convert (will be uppercased)
 * @returns ASCII art representation of the text
 *
 * @example
 * ```ts
 * const banner = toAscii('Hello');
 * console.log(banner);
 * ```
 */
export function toAscii(text: string): string {
  const upperText = text.toUpperCase();
  let asciiArt = createAsciiArtArray();
  let result = '';

  for (const char of upperText) {
    if (char === '\n') {
      // Add current art to result and start new line
      result += asciiArrayToString(asciiArt) + '\n';
      asciiArt = createAsciiArtArray();
      continue;
    }

    if (char === ' ') {
      // Add double space for better readability
      symbols.space(asciiArt);
      symbols.space(asciiArt);
      continue;
    }

    // Get renderer and add character
    const renderer = getRenderer(char);
    renderer(asciiArt);
  }

  // Add final art
  result += asciiArrayToString(asciiArt);

  return result;
}
