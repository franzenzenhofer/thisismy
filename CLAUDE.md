# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

`thisismy` is a CLI tool that concatenates files and URLs into a single formatted output, designed for preparing context for LLM prompts. It supports glob patterns, watch mode, clipboard copying, and multiple output formats.

## Commands

```bash
# Install dependencies
npm install

# Link globally for CLI access
npm link

# Run tests
npm test

# Run the tool
thisismy [options] [files/URLs...]

# Default behavior (no args): -c -r -y with pattern '*'
thisismy
```

## Architecture

Single-file CLI application (`thisismy.js`, ~1000 lines) using ES modules. Key flow:

1. **Option Parsing** (lines 82-127): Uses `command-line-args` with aliases
2. **Default Loading** (line 158): Merges `thisismy.json` defaults with CLI args
3. **Resource Resolution** (lines 535-640): Glob patterns → filtered file list using `ignore` library
4. **Content Processing** (lines 733-763): Reads files/URLs → transforms → formats output
5. **Output Handling**: Clipboard (`clipboardy`), file write, or stdout

### Key Dependencies

- **`@mozilla/readability` + `jsdom`**: Extracts main content from HTML pages
- **`puppeteer`**: Fallback for JS-rendered pages
- **`chokidar`**: File watching for `-w` mode
- **`ignore`**: Respects `.gitignore`/`.thisismyignore` patterns
- **`glob`**: Pattern matching with `globSync`

### Ignore System (lines 30-77, 535-557)

Priority: `.thisismyignore` > `.gitignore` > default ignores (node_modules, dotfiles, binaries). Use `-g` (greedy) to bypass.

### Output Formats

`--format md|txt|json|html` (default: md). Each format handler in `format*()` functions (lines 800-878).

## Testing

```bash
# Run all tests
npm test

# Test files are in test/ directory
# Tests use Mocha + Chai (ESM)
```

## Configuration Files

- **`thisismy.json`**: Local defaults, created with `-b` flag. Merged with CLI args at runtime.
- **`.thisismyignore`**: Project-specific ignore patterns (like .gitignore format)
