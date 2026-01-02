/**
 * console-banner - Create stunning ASCII art banners for your console logs
 *
 * @packageDocumentation
 */

// Main API
export { toAscii } from './ascii.js';
export { log, test, here, table } from './logging.js';
export { styleString } from './styles.js';

// Type exports
export type {
  Style,
  ConsoleStyle,
  ArrowStyle,
  AsciiArtArray,
  CharacterRenderer,
  SupportedCharacter,
  TableRow,
  ColumnStyles,
} from './types.js';

// Utility exports
export { getSupportedCharacters, isSupported } from './character-map.js';

// Import for default export
import { toAscii } from './ascii.js';
import { log, test, here, table } from './logging.js';
import { styleString } from './styles.js';
import { getSupportedCharacters, isSupported } from './character-map.js';

/**
 * Main API object for convenience
 *
 * @example
 * ```ts
 * import banner from 'console-banner';
 *
 * banner.log('Hello World', ['x10', 'green']);
 * banner.test(1);
 * banner.here(42);
 * ```
 */
const banner = {
  toAscii,
  log,
  test,
  here,
  table,
  styleString,
  getSupportedCharacters,
  isSupported,
};

export default banner;
