# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

`thisismy` is a CLI tool that concatenates files and URLs into a single formatted output, designed for preparing context for LLM prompts. Supports glob patterns, watch mode, clipboard copying, and multiple output formats.

## Commands

```bash
npm install                # Install dependencies
npm run build              # Compile TypeScript → dist/
npm run typecheck          # Check types without emitting
npm test                   # Run 83 tests with Vitest
npm run test:watch         # Watch mode
npm run test:coverage      # Coverage report (95%+ required)
npm link                   # Link CLI globally
```

## Architecture (v2026-1)

### Modular TypeScript Structure

```
src/
├── types.ts        # Type definitions only
├── constants.ts    # Binary extensions, default ignores
├── size.ts         # parseSizeLimit, bytesToMB, bytesToKB
├── strings.ts      # formatDate, escapeHtml, applyTiny, countLines
├── colorize.ts     # colorize function
├── tree.ts         # buildTree, getTreeStrings
├── transform.ts    # transformContent
├── formatters.ts   # formatJson, formatTxt, formatHtml, formatMarkdown
├── url.ts          # isUrl, parsePredefinedLines
├── patterns.ts     # makeRecursivePattern
├── options.ts      # removeBackupFlag, mergeOptions
└── index.ts        # Barrel export
```

### Code Rules (MANDATORY)

| Rule | Limit |
|------|-------|
| Lines per file | ≤150 |
| Functions per file | ≤4 |
| Function length | ≤30 lines |
| Parameters | ≤4 |
| Test coverage | ≥95% lines, ≥90% branches |

### Development Principles

- **TDD**: Write failing test → minimal code → refactor
- **DRY**: Zero duplication, single source of truth
- **KISS**: Simplest solution that works
- **Modular**: Small focused files, single responsibility
- **Fail Fast**: No fallbacks, fail early and loud

## Testing

Tests are in `src/pure.test.js` using Vitest. Run with:

```bash
npm test                   # All 83 tests
npm run test:coverage      # With coverage thresholds
```

Coverage thresholds: 95% statements, 90% branches, 90% functions, 95% lines

## Legacy CLI

Main CLI is still `thisismy.js` (~1000 lines). Refactor to import from `src/` is planned.

## Configuration Files

- **`thisismy.json`**: Local defaults (created with `-b` flag)
- **`.thisismyignore`**: Project-specific ignore patterns
- **`tsconfig.json`**: Strict TypeScript config
- **`vitest.config.js`**: Test configuration with coverage

## Key Dependencies

| Package | Purpose |
|---------|---------|
| `@mozilla/readability` + `jsdom` | Extract main content from HTML |
| `puppeteer` | Fallback for JS-rendered pages |
| `chokidar` | File watching |
| `ignore` | .gitignore/.thisismyignore patterns |
| `glob` | Pattern matching |
