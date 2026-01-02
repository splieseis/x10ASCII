/**
 * Basic usage examples for console-banner
 */

import { log, test, here, table, toAscii, styleString } from '../src/index.js';

console.log('\n=== Basic ASCII Art ===\n');
console.log(toAscii('HELLO'));

console.log('\n=== Styled ASCII Art ===\n');
log('CONSOLE', ['x10', 'cyan', 'bold']);
log('BANNER', ['x10', 'magenta']);

console.log('\n=== Debug Markers ===\n');
test(1, ['x10', 'blue', 'singleArrow']);
log('Processing data...', ['yellow']);
here(42, ['green', 'doubleArrow']);

console.log('\n=== Styled Text (no ASCII) ===\n');
log('Success!', ['green', 'bold']);
log('Warning', ['yellow', 'underline']);
log('Error occurred', ['red', 'bold', 'reverse']);

console.log('\n=== Styled Tables ===\n');
const tableData = [
  { name: 'Alice Johnson', age: 30, role: 'Developer' },
  { name: 'Bob Smith', age: 25, role: 'Designer' },
  { name: 'Charlie Brown', age: 35, role: 'Manager' },
];

const colStyles = [
  ['bold', 'green'],
  ['cyan'],
  ['magenta', 'underline'],
];

table(tableData, colStyles);

console.log('\n=== Inline Styling ===\n');
const user = styleString('Alice', ['green', 'bold']);
const action = styleString('logged in', ['cyan']);
console.log(`${user} ${action} at ${new Date().toLocaleTimeString()}`);

console.log('\n=== Multi-line ASCII ===\n');
log('LINE 1\nLINE 2\nLINE 3', ['x10', 'blue']);

console.log('\n=== All Supported Characters ===\n');
log('0123456789', ['x10', 'green']);
log('ABCDEFGHIJKLM', ['x10', 'cyan']);
log('NOPQRSTUVWXYZ', ['x10', 'magenta']);
log('!?+-=@$%', ['x10', 'yellow']);
