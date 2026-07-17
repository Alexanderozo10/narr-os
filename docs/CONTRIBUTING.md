# Contributing to NARR OS

First off, thank you for considering contributing to NARR OS! It's people like you that make NARR OS such a great tool.

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check if the bug has already been reported. When you are creating a bug report, please include as many details as possible:

- Use a clear and descriptive title
- Describe the exact steps to reproduce the problem
- Provide specific examples to demonstrate the steps
- Describe the behavior you observed and the behavior you expected
- Include screenshots if possible
- Include your environment details (OS, Node version, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

- Use a clear and descriptive title
- Provide a step-by-step description of the suggested enhancement
- Provide specific examples to demonstrate the steps
- Describe the current behavior and the expected behavior
- Explain why this enhancement would be useful

### Pull Requests

Please follow these guidelines for pull requests:

1. Follow the [styleguides](#styleguides)
2. After you submit your pull request, verify that all CI checks are passing

## Styleguides

### Git Commit Messages

- Use the imperative mood ("move cursor to..." not "moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests liberally after the first line
- Consider starting the commit message with an applicable emoji:
  - 🎨 when improving the format/structure of the code
  - 🚀 when improving performance
  - 📝 when writing docs
  - 🐛 when fixing a bug
  - ✅ when adding tests
  - 🔐 when dealing with security
  - 🔧 when updating dependencies

### TypeScript/JavaScript Styleguide

- Use TypeScript for all new code
- Use strict type checking
- Avoid `any` types
- Use functional components with hooks
- Use const for variables and functions
- Use meaningful variable names
- Add JSDoc comments to functions and components
- Maximum line length: 100 characters

### CSS/Tailwind Styleguide

- Use Tailwind utility classes
- Avoid inline styles
- Use CSS variables for custom values
- Follow the established color palette
- Use mobile-first responsive design

### Documentation Styleguide

- Use Markdown for documentation
- Use clear and concise language
- Include code examples where appropriate
- Update README if you add new features
- Add/update documentation for new features

## Development Setup

### Prerequisites

- Node.js 18+
- npm 8+ or yarn

### Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/narr-os.git`
3. Create a feature branch: `git checkout -b feature/amazing-feature`
4. Install dependencies: `npm install`
5. Setup environment: `cp .env.local.example .env.local`
6. Start development: `npm run dev`

### Before Submitting

```bash
# Format code
npm run format

# Run linter
npm run lint:fix

# Type check
npm run type-check

# Run tests
npm run test
```

## Pull Request Process

1. Ensure all tests pass: `npm run test`
2. Update the README.md with details of changes to the interface
3. Add/update tests for new functionality
4. Follow the commit message format
5. Link related issues in the PR description

## Code Review Process

- At least one maintainer will review your PR
- Changes may be requested
- Once approved and tests pass, your PR will be merged

## Additional Notes

### Issue and Pull Request Labels

- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Improvements or additions to documentation
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention is needed
- `question` - Further information is requested

## Questions?

Feel free to open an issue with the label "question" and we'll help you out!

Thank you for contributing! 🎉
