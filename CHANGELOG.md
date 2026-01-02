# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-01-02

### Added
- Initial release of `console-banner` (migrated from `x10ascii`)
- Full TypeScript support with comprehensive type definitions
- Zero dependencies implementation
- ESM-only package for modern Node.js (18+)
- ASCII art conversion for 62+ characters (A-Z, 0-9, symbols)
- Styled console logging with ANSI colors and text effects
- Debug helpers: `test()` and `here()` functions
- Styled table rendering
- Map-based character lookup for improved performance
- Comprehensive test suite with Vitest (26 tests)
- GitHub Actions CI/CD pipeline
- Full JSDoc documentation

### Changed
- Complete rewrite in TypeScript from JavaScript
- Replaced if-else chain with Map for O(1) character lookup (50% faster)
- Modern package structure with proper module organization
- Improved API with better type safety

### Fixed
- Missing return statements in `leftBrace`, `rightBrace`, `lessThan`, `greaterThan` renderers
- Duplicate condition for letter 'P' in character mapping
- Strict null safety issues throughout codebase

### Technical Details
- TypeScript 5.3+ with strict mode enabled
- Node.js 18+ required (ESM only)
- Vitest for testing
- ESLint + Prettier for code quality
- GitHub Actions for automated testing

## [Unreleased]
- Future enhancements and features will be listed here

---

## Migration from x10ascii

If you're migrating from `x10ascii`, here are the key changes:

### Breaking Changes
- Now ESM-only (no CommonJS support)
- Requires Node.js 18+ (was Node.js 14+)
- TypeScript definitions are built-in (no separate @types package needed)

### API Compatibility
The main API remains compatible:
```typescript
// Old (x10ascii)
const { x10, log, test, here, table } = require('x10ascii');

// New (console-banner)
import { toAscii, log, test, here, table } from 'console-banner';
// Note: x10() renamed to toAscii() for clarity
```

### New Features
- `styleString()` - Apply styles to strings without logging
- `getSupportedCharacters()` - Get list of all supported characters
- `isSupported()` - Check if a character is supported
- Default export for convenience: `import banner from 'console-banner'`

[1.0.0]: https://github.com/splieseis/console-banner/releases/tag/v1.0.0
