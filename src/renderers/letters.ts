/**
 * ASCII art renderers for letters A-Z
 */

import type { CharacterRenderer } from '../types.js';

export const a: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|  _  |');
  art[2].push('| |_| |');
  art[3].push('|  _  |');
  art[4].push('| | | |');
  art[5].push('|_| |_|');
  return art;
};

export const b: CharacterRenderer = (art) => {
  art[0].push(' ____   ');
  art[1].push('|  _  \\ ');
  art[2].push('| |_| / ');
  art[3].push('|  _  \\ ');
  art[4].push('| |_|  |');
  art[5].push('|_____/ ');
  return art;
};

export const c: CharacterRenderer = (art) => {
  art[0].push(' ____ ');
  art[1].push('|  __\\');
  art[2].push('| |   ');
  art[3].push('| |   ');
  art[4].push('| |__ ');
  art[5].push('|____/');
  return art;
};

export const d: CharacterRenderer = (art) => {
  art[0].push(' ____  ');
  art[1].push('|  _ \\ ');
  art[2].push('| | | |');
  art[3].push('| | | |');
  art[4].push('| |_| |');
  art[5].push('|____/ ');
  return art;
};

export const e: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|  ___|');
  art[2].push('| |___ ');
  art[3].push('|  ___|');
  art[4].push('| |___ ');
  art[5].push('|_____|');
  return art;
};

export const f: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|  ___|');
  art[2].push('| |___ ');
  art[3].push('|  ___|');
  art[4].push('| |    ');
  art[5].push('|_|    ');
  return art;
};

export const g: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|  ___|');
  art[2].push('| |    ');
  art[3].push('| |  _ ');
  art[4].push('| |_| |');
  art[5].push('|_____|');
  return art;
};

export const h: CharacterRenderer = (art) => {
  art[0].push(' _    _ ');
  art[1].push('| |  | |');
  art[2].push('| |__| |');
  art[3].push('|  __  |');
  art[4].push('| |  | |');
  art[5].push('|_|  |_|');
  return art;
};

export const i: CharacterRenderer = (art) => {
  art[0].push(' _ ');
  art[1].push('| |');
  art[2].push('| |');
  art[3].push('| |');
  art[4].push('| |');
  art[5].push('|_|');
  return art;
};

export const j: CharacterRenderer = (art) => {
  art[0].push('     _ ');
  art[1].push('    | |');
  art[2].push('    | |');
  art[3].push(' _  | |');
  art[4].push('| |_| |');
  art[5].push('|_____|');
  return art;
};

export const k: CharacterRenderer = (art) => {
  art[0].push(' _    __');
  art[1].push('| |  / /');
  art[2].push('| |_/ / ');
  art[3].push('|  _ |  ');
  art[4].push('| | \\ \\ ');
  art[5].push('|_|  \\_\\');
  return art;
};

export const l: CharacterRenderer = (art) => {
  art[0].push(' _     ');
  art[1].push('| |    ');
  art[2].push('| |    ');
  art[3].push('| |    ');
  art[4].push('| |___ ');
  art[5].push('|_____|');
  return art;
};

export const m: CharacterRenderer = (art) => {
  art[0].push(' _________ ');
  art[1].push('|  _   _  |');
  art[2].push('| | | | | |');
  art[3].push('| | | | | |');
  art[4].push('| | | | | |');
  art[5].push('|_| |_| |_|');
  return art;
};

export const n: CharacterRenderer = (art) => {
  art[0].push(' _   _ ');
  art[1].push('| \\ | |');
  art[2].push('|  \\| |');
  art[3].push('|     |');
  art[4].push('| |\\  |');
  art[5].push('|_| \\_|');
  return art;
};

export const o: CharacterRenderer = (art) => {
  art[0].push(' ______ ');
  art[1].push('|  __  |');
  art[2].push('| |  | |');
  art[3].push('| |  | |');
  art[4].push('| |__| |');
  art[5].push('|______|');
  return art;
};

export const p: CharacterRenderer = (art) => {
  art[0].push(' ____   ');
  art[1].push('|  _  \\ ');
  art[2].push('| |_|  |');
  art[3].push('|  __ / ');
  art[4].push('| |     ');
  art[5].push('|_|     ');
  return art;
};

export const q: CharacterRenderer = (art) => {
  art[0].push(' _____  ');
  art[1].push('|  _  | ');
  art[2].push('| | | | ');
  art[3].push('| | | | ');
  art[4].push('| |_\\ \\ ');
  art[5].push('|____\\_\\');
  return art;
};

export const r: CharacterRenderer = (art) => {
  art[0].push(' ____   ');
  art[1].push('|  _  \\ ');
  art[2].push('| |_|  |');
  art[3].push('|  _  / ');
  art[4].push('| | \\ \\ ');
  art[5].push('|_|  \\ \\');
  return art;
};

export const s: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|  ___|');
  art[2].push('| |___ ');
  art[3].push('|___  |');
  art[4].push(' ___| |');
  art[5].push('|_____|');
  return art;
};

export const t: CharacterRenderer = (art) => {
  art[0].push(' _____ ');
  art[1].push('|_   _|');
  art[2].push('  | |  ');
  art[3].push('  | |  ');
  art[4].push('  | |  ');
  art[5].push('  |_|  ');
  return art;
};

export const u: CharacterRenderer = (art) => {
  art[0].push(' _   _ ');
  art[1].push('| | | |');
  art[2].push('| | | |');
  art[3].push('| | | |');
  art[4].push('| |_| |');
  art[5].push('|_____|');
  return art;
};

export const v: CharacterRenderer = (art) => {
  art[0].push(' _   _ ');
  art[1].push('| | | |');
  art[2].push('| | | |');
  art[3].push('| | | |');
  art[4].push('\\ \\_/ /');
  art[5].push(' \\___/ ');
  return art;
};

export const w: CharacterRenderer = (art) => {
  art[0].push(' _   _   _ ');
  art[1].push('| | | | | |');
  art[2].push('| | | | | |');
  art[3].push('| | | | | |');
  art[4].push('| |_| |_| |');
  art[5].push('|_________|');
  return art;
};

export const x: CharacterRenderer = (art) => {
  art[0].push(' _    _ ');
  art[1].push('\\ \\  / /');
  art[2].push(' \\ \\/ / ');
  art[3].push(' |    | ');
  art[4].push(' / /\\ \\ ');
  art[5].push('/_/  \\_\\');
  return art;
};

export const y: CharacterRenderer = (art) => {
  art[0].push(' _   _ ');
  art[1].push('\\ \\_/ /');
  art[2].push(' \\   / ');
  art[3].push('  | |  ');
  art[4].push('  | |  ');
  art[5].push('  |_|  ');
  return art;
};

export const z: CharacterRenderer = (art) => {
  art[0].push(' ______  ');
  art[1].push('|____  / ');
  art[2].push('    / /  ');
  art[3].push('   / /   ');
  art[4].push('  / /___ ');
  art[5].push(' /______|');
  return art;
};
