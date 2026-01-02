/**
 * Advanced usage examples for console-banner
 */

import banner, {
  log,
  table,
  toAscii,
  styleString,
  getSupportedCharacters,
  isSupported,
} from '../src/index.js';

console.log('\n');
log('ADVANCED FEATURES', ['x10', 'magenta', 'bold']);
console.log('\n');

// Example 1: Using the default export
console.log('📍 Example 1: Default Export\n');

banner.log('Using default export', ['cyan', 'bold']);
banner.test(1);
banner.here(2);

// Example 2: Inline styling
console.log('\n📍 Example 2: Inline Styling\n');

const username = styleString('admin', ['green', 'bold']);
const status = styleString('online', ['cyan']);
const timestamp = new Date().toLocaleTimeString();

console.log(`User: ${username} | Status: ${status} | Time: ${timestamp}`);

// Example 3: Complex tables
console.log('\n📍 Example 3: Complex Tables\n');

const performanceData = [
  { operation: 'Database Query', time: 45, status: 'OK' },
  { operation: 'API Call', time: 120, status: 'SLOW' },
  { operation: 'Cache Hit', time: 2, status: 'FAST' },
  { operation: 'File Read', time: 15, status: 'OK' },
];

table(performanceData, [
  ['bold', 'white'],
  ['yellow'],
  ['green'],
]);

// Example 4: Check supported characters
console.log('\n📍 Example 4: Supported Characters\n');

const testChars = ['A', 'Z', '0', '9', '!', '@', '#', '$'];

for (const char of testChars) {
  const supported = isSupported(char);
  const status = supported ? styleString('✓', ['green']) : styleString('✗', ['red']);
  console.log(`${status} Character '${char}' ${supported ? 'is' : 'is not'} supported`);
}

console.log(`\nTotal supported characters: ${getSupportedCharacters().length}`);

// Example 5: Multi-line banners with styling
console.log('\n📍 Example 5: Multi-line Banners\n');

const banner1 = toAscii('STAGE 1');
const banner2 = toAscii('STAGE 2');
const banner3 = toAscii('STAGE 3');

console.log(styleString(banner1, ['blue']));
console.log('Initializing...\n');

console.log(styleString(banner2, ['yellow']));
console.log('Processing...\n');

console.log(styleString(banner3, ['green']));
console.log('Complete!\n');

// Example 6: Combining styles
console.log('📍 Example 6: Style Combinations\n');

log('Bold + Red', ['bold', 'red']);
log('Italic + Cyan', ['italic', 'cyan']);
log('Underline + Green', ['underline', 'green']);
log('Reverse + Yellow', ['reverse', 'yellow']);
log('Bold + Underline + Magenta', ['bold', 'underline', 'magenta']);

// Example 7: Background colors
console.log('\n📍 Example 7: Background Colors\n');

log('White on Red', ['white', 'bgRed']);
log('Black on Green', ['black', 'bgGreen']);
log('White on Blue', ['white', 'bgBlue']);
log('Black on Yellow', ['black', 'bgYellow']);

// Example 8: Using banner as namespace
console.log('\n📍 Example 8: Banner Namespace\n');

console.log('Supported characters:', banner.getSupportedCharacters().slice(0, 10).join(', '), '...');
console.log('Is "X" supported?', banner.isSupported('X'));

// Example 9: Error handling demonstration
console.log('\n📍 Example 9: Graceful Error Handling\n');

try {
  // Invalid styles are filtered out with a warning
  log('Invalid styles filtered', ['red', 'not-a-style', 'bold']);
} catch (error) {
  console.error('Error:', (error as Error).message);
}

console.log('\n');
log('EXAMPLES COMPLETE', ['x10', 'green']);
console.log('\n');
