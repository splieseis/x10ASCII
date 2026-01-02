# 🎨 console-banner

> Create stunning ASCII art banners for your console logs

[![npm version](https://img.shields.io/npm/v/console-banner.svg)](https://www.npmjs.com/package/console-banner)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Make your terminal output stand out.** Perfect for debugging, logging, and creating eye-catching CLI tools. LLMs are terrible at ASCII art—let this package do it for you!

## ✨ Features

- 🎯 **Zero dependencies** - Lightweight and fast
- 💪 **TypeScript native** - Full type safety and IntelliSense
- 🎨 **Rich styling** - 16 colors, backgrounds, and text effects
- 📊 **Styled tables** - Format tabular data beautifully
- 🐛 **Debug helpers** - Quick TEST/HERE markers with line numbers
- ⚡ **Optimized** - Map-based character lookup for better performance
- 🔤 **62+ characters** - Letters, numbers, and common symbols

## 📦 Installation

```bash
npm install console-banner
```

## 🚀 Quick Start

### Basic Usage

```typescript
import { log, toAscii } from 'console-banner';

// Simple ASCII art
console.log(toAscii('HELLO'));

// Styled ASCII art
log('WELCOME', ['x10', 'green', 'bold']);

// Regular text with styling
log('Error occurred!', ['red', 'bold']);
```

### Debug Markers

```typescript
import { test, here } from 'console-banner';

// Quick test markers
test(1);  // ===) TEST 1 (===
test(2, ['x10', 'blue', 'singleArrow']);

// "Here" markers for tracking execution
here();   // ===) HERE 0 (===
here(42, ['yellow', 'bold']);
```

### Styled Tables

```typescript
import { table } from 'console-banner';

const data = [
  { name: 'Alice', age: 30, email: 'alice@example.com' },
  { name: 'Bob', age: 25, email: 'bob@example.com' }
];

const columnStyles = [
  ['bold', 'green'],      // name column
  ['cyan'],               // age column
  ['magenta', 'underline'] // email column
];

table(data, columnStyles);
```

## 📖 API Reference

### `toAscii(text: string): string`

Convert text to ASCII art banner.

```typescript
const banner = toAscii('CODE');
console.log(banner);
```

### `log(message: string, styles?: Style[]): void`

Log a styled message. Use `'x10'` style to convert to ASCII art.

```typescript
log('Success!', ['green', 'bold']);
log('ERROR', ['x10', 'red']);
```

### `test(number?: number, styles?: Style[]): void`

Log a TEST marker. Default styles: `['x10', 'red', 'doubleArrow']`

```typescript
test(1);
test(42, ['blue', 'singleArrow']);
```

### `here(number?: number, styles?: Style[]): void`

Log a HERE marker. Default styles: `['x10', 'green', 'doubleArrow']`

```typescript
here();
here(123, ['yellow']);
```

### `table(data: TableRow[], columnStyles: ColumnStyles): void`

Log a styled table.

```typescript
table(data, [['bold'], ['cyan']]);
```

### `styleString(text: string, styles: Style[]): string`

Apply styles to a string and return it.

```typescript
const styled = styleString('Important', ['red', 'bold']);
console.log(styled);
```

## 🎨 Available Styles

### Colors
`black`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan`, `white`

### Background Colors
`bgBlack`, `bgRed`, `bgGreen`, `bgYellow`, `bgBlue`, `bgMagenta`, `bgCyan`, `bgWhite`

### Text Effects
`bold`, `dim`, `italic`, `underline`, `blink`, `reverse`, `crossedOut`

### Arrow Styles (for test/here)
`noArrow`, `singleArrow`, `doubleArrow`

### Special
`x10` - Convert text to ASCII art banner

## 🔤 Supported Characters

- **Letters**: A-Z (case insensitive)
- **Numbers**: 0-9
- **Symbols**: `. _ - ! ? / \ ( ) % $ + ' " @ = [ ] < >`
- **Special**: Space, newline

Use `getSupportedCharacters()` to get the full list programmatically.

## 🎯 Use Cases

### Debugging Complex Applications
```typescript
import { test, here } from 'console-banner';

function processData() {
  test(1); // Mark entry point
  // ... complex logic
  here(42); // Mark checkpoint
  // ... more logic
}
```

### Eye-Catching CLI Tools
```typescript
import { log } from 'console-banner';

console.log('\n');
log('MY CLI TOOL', ['x10', 'cyan', 'bold']);
console.log('\n');
```

### Highlighting Errors
```typescript
import { log } from 'console-banner';

try {
  // risky operation
} catch (error) {
  log('ERROR', ['x10', 'red']);
  console.error(error);
}
```

### Logging with Context
```typescript
import { log, styleString } from 'console-banner';

const user = 'Alice';
const action = styleString('logged in', ['green', 'bold']);
console.log(`${user} ${action}`);
```

## 💡 Why console-banner?

**Problem**: You want to make important logs stand out in a busy terminal, but:
- ASCII art is tedious to create manually
- LLMs are notoriously bad at generating ASCII art
- Existing solutions are complex or have many dependencies

**Solution**: `console-banner` gives you beautiful ASCII art banners and styled console output with a simple, typed API and zero dependencies.

## 🔧 TypeScript Support

Full TypeScript support with comprehensive type definitions:

```typescript
import type { Style, ConsoleStyle, TableRow } from 'console-banner';

const styles: Style[] = ['red', 'bold', 'x10'];
const data: TableRow[] = [{ name: 'Alice', age: 30 }];
```

## 📝 Examples

Check out the `examples/` directory for more usage examples.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT © [Simon Plieseis](https://github.com/splieseis)

## 🔗 Links

- [GitHub Repository](https://github.com/splieseis/console-banner)
- [npm Package](https://www.npmjs.com/package/console-banner)
- [Report Issues](https://github.com/splieseis/console-banner/issues)

---

**Made with ❤️ for developers who want their logs to stand out**
