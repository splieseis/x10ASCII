/**
 * Examples of using console-banner for debugging
 */

import { test, here, log, toAscii } from '../src/index.js';

console.log('\n' + '='.repeat(60));
log('DEBUGGING EXAMPLES', ['x10', 'cyan', 'bold']);
console.log('='.repeat(60) + '\n');

// Example 1: Marking checkpoints in code
console.log('📍 Example 1: Code Checkpoints\n');

function processUserData(userId: number) {
  test(1, ['green', 'singleArrow']);
  console.log(`Fetching user ${userId}...`);

  // Simulate API call
  const user = { id: userId, name: 'Alice', role: 'Developer' };

  here(10, ['yellow', 'doubleArrow']);
  console.log('User fetched:', user);

  return user;
}

processUserData(123);

// Example 2: Highlighting errors
console.log('\n📍 Example 2: Error Highlighting\n');

try {
  test(20, ['red', 'x10']);
  throw new Error('Something went wrong!');
} catch (error) {
  log('ERROR', ['x10', 'red', 'bold']);
  console.error((error as Error).message);
}

// Example 3: Success markers
console.log('\n📍 Example 3: Success Markers\n');

function deploy() {
  console.log('Starting deployment...');
  here(1, ['blue']);

  console.log('Running tests...');
  here(2, ['blue']);

  console.log('Building...');
  here(3, ['blue']);

  log('DEPLOYED', ['x10', 'green', 'bold']);
}

deploy();

// Example 4: Tracking iterations
console.log('\n📍 Example 4: Loop Tracking\n');

const items = ['config.json', 'data.csv', 'output.txt'];

for (let i = 0; i < items.length; i++) {
  test(i + 1, ['cyan', 'noArrow']);
  console.log(`Processing: ${items[i]}`);
}

// Example 5: Section markers
console.log('\n📍 Example 5: Section Markers\n');

console.log(toAscii('INIT'));
console.log('Initializing application...\n');

console.log(toAscii('LOAD'));
console.log('Loading configuration...\n');

console.log(toAscii('START'));
console.log('Application started!\n');

console.log('\n' + '='.repeat(60));
log('END OF EXAMPLES', ['green', 'bold']);
console.log('='.repeat(60) + '\n');
