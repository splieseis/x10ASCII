# Contributing to console-banner

First off, thank you for considering contributing to console-banner! 🎉

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Style Guidelines](#style-guidelines)

## Code of Conduct

This project follows a simple code of conduct: Be respectful, constructive, and professional.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the issue
- **Expected vs actual behavior**
- **Environment details** (Node.js version, OS, etc.)
- **Code samples** demonstrating the issue

### Suggesting Enhancements

Enhancement suggestions are welcome! Please provide:

- **Clear use case** - Why is this enhancement needed?
- **Proposed solution** - How would it work?
- **Alternatives considered** - What other approaches did you consider?

### Adding New Characters

Want to add support for new ASCII art characters?

1. Add the renderer function in `src/renderers/symbols.ts` or create a new category
2. Update the character map in `src/character-map.ts`
3. Update the `SupportedCharacter` type in `src/types.ts`
4. Add tests for the new character
5. Update documentation

### Code Contributions

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Ensure tests pass and add new tests if needed
5. Commit your changes (see commit message guidelines below)
6. Push to your fork
7. Open a Pull Request

## Development Setup

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher

### Setup Steps

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/console-banner.git
cd console-banner

# Install dependencies
npm install

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Build the project
npm run build

# Lint code
npm run lint

# Format code
npm run format
```

### Project Structure

```
console-banner/
├── src/                  # TypeScript source files
│   ├── index.ts         # Main exports
│   ├── types.ts         # Type definitions
│   ├── ascii.ts         # ASCII conversion logic
│   ├── logging.ts       # Console logging utilities
│   ├── styles.ts        # ANSI styling
│   ├── character-map.ts # Character lookup
│   └── renderers/       # Character renderers
│       ├── letters.ts   # A-Z
│       ├── numbers.ts   # 0-9
│       └── symbols.ts   # Special characters
├── examples/            # Usage examples
├── dist/                # Compiled output (generated)
└── tests/              # Test files (*.test.ts)
```

## Pull Request Process

1. **Update documentation** - Update README.md if you changed the API
2. **Update CHANGELOG.md** - Add your changes under `[Unreleased]`
3. **Ensure tests pass** - Run `npm test` and ensure all tests pass
4. **Ensure linting passes** - Run `npm run lint`
5. **Update types if needed** - Keep TypeScript definitions accurate
6. **Keep commits clean** - Squash or rebase if needed

### Pull Request Checklist

- [ ] Tests added/updated and passing
- [ ] Documentation updated
- [ ] CHANGELOG.md updated
- [ ] TypeScript compiles without errors
- [ ] Linting passes
- [ ] Code is formatted with Prettier
- [ ] Commit messages follow guidelines

## Style Guidelines

### TypeScript Style

- Use TypeScript strict mode (already configured)
- Prefer `const` over `let`, avoid `var`
- Use explicit return types for public functions
- Add JSDoc comments to all exported functions
- Use meaningful variable names

### Code Style

We use Prettier and ESLint to enforce code style:

```bash
# Format code
npm run format

# Check formatting
npm run format:check

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix
```

### Commit Message Guidelines

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(ascii): add support for curly braces

fix(table): handle empty arrays gracefully

docs(readme): add migration guide from x10ascii

test(styles): add tests for background colors
```

### Testing Guidelines

- Write tests for all new features
- Maintain or improve test coverage
- Use descriptive test names
- Group related tests with `describe` blocks
- Test edge cases and error conditions

```typescript
describe('functionName', () => {
  it('should handle normal input', () => {
    // Test normal case
  });

  it('should handle edge case', () => {
    // Test edge case
  });

  it('should throw error for invalid input', () => {
    // Test error handling
  });
});
```

## Questions?

Feel free to open an issue with the `question` label if you have any questions!

## License

By contributing to console-banner, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🎨
