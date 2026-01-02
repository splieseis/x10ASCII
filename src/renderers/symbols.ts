/**
 * ASCII art renderers for symbols and special characters
 */

import type { CharacterRenderer } from '../types.js';

export const space: CharacterRenderer = (art) => {
  for (let i = 0; i < art.length; i++) {
    const row = art[i];
    if (row) {
      row.push(' ');
    }
  }
  return art;
};

export const dot: CharacterRenderer = (art) => {
  art[0].push('   ');
  art[1].push('   ');
  art[2].push('   ');
  art[3].push('   ');
  art[4].push(' _ ');
  art[5].push('|_|');
  return art;
};

export const underscore: CharacterRenderer = (art) => {
  art[0].push('       ');
  art[1].push('       ');
  art[2].push('       ');
  art[3].push('       ');
  art[4].push(' _____ ');
  art[5].push('|_____|');
  return art;
};

export const dash: CharacterRenderer = (art) => {
  art[0].push('       ');
  art[1].push('       ');
  art[2].push(' _____ ');
  art[3].push('|_____|');
  art[4].push('       ');
  art[5].push('       ');
  return art;
};

export const exclamationMark: CharacterRenderer = (art) => {
  art[0].push(' _ ');
  art[1].push('| |');
  art[2].push('| |');
  art[3].push('|_|');
  art[4].push(' _ ');
  art[5].push('|_|');
  return art;
};

export const questionMark: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|___  |');
  art[2].push(' ___| |');
  art[3].push('|  ___|');
  art[4].push('|_|    ');
  art[5].push(' _     ');
  return art;
};

export const slash: CharacterRenderer = (art) => {
  art[0].push('     __');
  art[1].push('    / /');
  art[2].push('   / / ');
  art[3].push('  / /  ');
  art[4].push(' / /   ');
  art[5].push('/_/    ');
  return art;
};

export const backslash: CharacterRenderer = (art) => {
  art[0].push('__     ');
  art[1].push('\\ \\    ');
  art[2].push(' \\ \\   ');
  art[3].push('  \\ \\  ');
  art[4].push('   \\ \\ ');
  art[5].push('    \\_\\');
  return art;
};

export const leftBrace: CharacterRenderer = (art) => {
  art[0].push('   __');
  art[1].push('  / /');
  art[2].push(' / / ');
  art[3].push('|  | ');
  art[4].push(' \\ \\ ');
  art[5].push('  \\_\\');
  return art;
};

export const rightBrace: CharacterRenderer = (art) => {
  art[0].push('__   ');
  art[1].push('\\ \\  ');
  art[2].push(' \\ \\ ');
  art[3].push(' |  |');
  art[4].push(' / / ');
  art[5].push('/_/  ');
  return art;
};

export const percent: CharacterRenderer = (art) => {
  art[0].push(' _   __');
  art[1].push('|_| / /');
  art[2].push('   / / ');
  art[3].push('  / /  ');
  art[4].push(' / / _ ');
  art[5].push('/_/ |_|');
  return art;
};

export const dollar: CharacterRenderer = (art) => {
  art[0].push(' __|__ ');
  art[1].push('|  ___|');
  art[2].push('| ||__ ');
  art[3].push('|___  |');
  art[4].push(' __|| |');
  art[5].push('|__|__|');
  return art;
};

export const plus: CharacterRenderer = (art) => {
  art[0].push('       ');
  art[1].push('   _   ');
  art[2].push(' _| |_ ');
  art[3].push('|_   _|');
  art[4].push('  |_|  ');
  art[5].push('       ');
  return art;
};

export const singleQuote: CharacterRenderer = (art) => {
  art[0].push(' _ ');
  art[1].push('| |');
  art[2].push('|_|');
  art[3].push('   ');
  art[4].push('   ');
  art[5].push('   ');
  return art;
};

export const doubleQuote: CharacterRenderer = (art) => {
  art[0].push(' _   _ ');
  art[1].push('| | | |');
  art[2].push('|_| |_|');
  art[3].push('       ');
  art[4].push('       ');
  art[5].push('       ');
  return art;
};

export const atSign: CharacterRenderer = (art) => {
  art[0].push('       ');
  art[1].push(' _____ ');
  art[2].push('|  _  |');
  art[3].push('| | | |');
  art[4].push('| |___|');
  art[5].push('|____  ');
  return art;
};

export const equalSign: CharacterRenderer = (art) => {
  art[0].push('       ');
  art[1].push(' _____ ');
  art[2].push('|_____|');
  art[3].push(' _____ ');
  art[4].push('|_____|');
  art[5].push('       ');
  return art;
};

export const leftSquareBracket: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|  ___|');
  art[2].push('| |    ');
  art[3].push('| |    ');
  art[4].push('| |___ ');
  art[5].push('|_____|');
  return art;
};

export const rightSquareBracket: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|___  |');
  art[2].push('    | |');
  art[3].push('    | |');
  art[4].push(' ___| |');
  art[5].push('|_____|');
  return art;
};

export const lessThan: CharacterRenderer = (art) => {
  art[0].push('    ');
  art[1].push('  __');
  art[2].push(' / /');
  art[3].push('/ / ');
  art[4].push('\\ \\ ');
  art[5].push(' \\_\\');
  return art;
};

export const greaterThan: CharacterRenderer = (art) => {
  art[0].push('    ');
  art[1].push('__  ');
  art[2].push('\\ \\ ');
  art[3].push(' \\ \\');
  art[4].push(' / /');
  art[5].push('/_/ ');
  return art;
};
