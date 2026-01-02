/**
 * ASCII art renderers for numbers 0-9
 */

import type { CharacterRenderer } from '../types.js';

export const zero: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|  _  |');
  art[2].push('| | | |');
  art[3].push('| | | |');
  art[4].push('| |_| |');
  art[5].push('|_____|');
  return art;
};

export const one: CharacterRenderer = (art) => {
  art[0].push('   __ ');
  art[1].push(' /   |');
  art[2].push('/_/| |');
  art[3].push('   | |');
  art[4].push('   | |');
  art[5].push('   |_|');
  return art;
};

export const two: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|___  |');
  art[2].push(' ___| |');
  art[3].push('|  ___|');
  art[4].push('| |___ ');
  art[5].push('|_____|');
  return art;
};

export const three: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|___  |');
  art[2].push(' ___| |');
  art[3].push('|___  |');
  art[4].push(' ___| |');
  art[5].push('|_____|');
  return art;
};

export const four: CharacterRenderer = (art) => {
  art[0].push(' _       ');
  art[1].push('| |  _   ');
  art[2].push('| |_| |_ ');
  art[3].push('|___   _|');
  art[4].push('    | |  ');
  art[5].push('    |_|  ');
  return art;
};

export const five: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|  ___|');
  art[2].push('| |__  ');
  art[3].push('|___ \\ ');
  art[4].push(' ___| |');
  art[5].push('|____/ ');
  return art;
};

export const six: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|  ___|');
  art[2].push('| |___ ');
  art[3].push('|  _  |');
  art[4].push('| |_| |');
  art[5].push('|_____|');
  return art;
};

export const seven: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|__   /');
  art[2].push('   / / ');
  art[3].push('  / /  ');
  art[4].push(' / /   ');
  art[5].push('/_/    ');
  return art;
};

export const eight: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|  _  |');
  art[2].push('| |_| |');
  art[3].push('|  _  |');
  art[4].push('| |_| |');
  art[5].push('|_____|');
  return art;
};

export const nine: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|  _  |');
  art[2].push('| |_| |');
  art[3].push('|___  |');
  art[4].push(' ___| |');
  art[5].push('|_____|');
  return art;
};
