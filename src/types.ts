/**
 * Type definitions for console-banner
 */

/**
 * ANSI console style names
 */
export type ConsoleStyle =
  // Text styles
  | 'bold'
  | 'dim'
  | 'italic'
  | 'underline'
  | 'blink'
  | 'rapidBlink'
  | 'reverse'
  | 'conceal'
  | 'crossedOut'
  | 'doubleUnderline'
  // Foreground colors
  | 'black'
  | 'red'
  | 'green'
  | 'yellow'
  | 'blue'
  | 'magenta'
  | 'cyan'
  | 'white'
  // Background colors
  | 'bgBlack'
  | 'bgRed'
  | 'bgGreen'
  | 'bgYellow'
  | 'bgBlue'
  | 'bgMagenta'
  | 'bgCyan'
  | 'bgWhite';

/**
 * Arrow styles for TEST/HERE functions
 */
export type ArrowStyle = 'noArrow' | 'singleArrow' | 'doubleArrow';

/**
 * All available style options
 */
export type Style = ConsoleStyle | ArrowStyle | 'x10';

/**
 * ASCII art array structure - 6 rows of strings
 */
export type AsciiArtArray = [string[], string[], string[], string[], string[], string[]];

/**
 * Function that adds a character to the ASCII art array
 */
export type CharacterRenderer = (asciiArtObj: AsciiArtArray) => AsciiArtArray;

/**
 * Supported characters for ASCII art conversion
 */
export type SupportedCharacter =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'J'
  | 'K'
  | 'L'
  | 'M'
  | 'N'
  | 'O'
  | 'P'
  | 'Q'
  | 'R'
  | 'S'
  | 'T'
  | 'U'
  | 'V'
  | 'W'
  | 'X'
  | 'Y'
  | 'Z'
  | '0'
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | ' '
  | '.'
  | '_'
  | '-'
  | '!'
  | '?'
  | '/'
  | '\\'
  | '('
  | ')'
  | '%'
  | '$'
  | '+'
  | "'"
  | '"'
  | '@'
  | '='
  | '['
  | ']'
  | '<'
  | '>'
  | '\n';

/**
 * Table row data - any object with string or number values
 */
export type TableRow = Record<string, string | number>;

/**
 * Column styles for table rendering
 */
export type ColumnStyles = Style[][];
