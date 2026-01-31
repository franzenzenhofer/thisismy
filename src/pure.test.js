/**
 * Comprehensive tests for pure functions
 * TDD: These tests are written FIRST, before implementation
 */

import { describe, it, expect } from 'vitest';
import {
  parseSizeLimit,
  formatDate,
  escapeHtml,
  colorize,
  buildTree,
  getTreeStrings,
  transformContent,
  formatJson,
  formatTxt,
  formatHtml,
  formatMarkdown,
  isUrl,
  parsePredefinedLines,
  applyTiny,
  countLines,
  bytesToMB,
  bytesToKB,
  makeRecursivePattern,
  removeBackupFlag,
  mergeOptions,
  extendedBinaryExtensions,
  defaultIgnores
} from './index.js';

// =============================================================================
// parseSizeLimit
// =============================================================================
describe('parseSizeLimit', () => {
  it('returns 1MB (1048576 bytes) when undefined', () => {
    expect(parseSizeLimit(undefined)).toEqual({ bytes: 1048576 });
  });

  it('returns undefined bytes when "no"', () => {
    expect(parseSizeLimit('no')).toEqual({ bytes: undefined });
  });

  it('returns undefined bytes when "NO" (case insensitive)', () => {
    expect(parseSizeLimit('NO')).toEqual({ bytes: undefined });
  });

  it('parses "500kb" to 512000 bytes', () => {
    expect(parseSizeLimit('500kb')).toEqual({ bytes: 512000 });
  });

  it('parses "2mb" to 2097152 bytes', () => {
    expect(parseSizeLimit('2mb')).toEqual({ bytes: 2097152 });
  });

  it('parses "1.5mb" to 1572864 bytes', () => {
    expect(parseSizeLimit('1.5mb')).toEqual({ bytes: 1572864 });
  });

  it('parses "100" (no unit) as MB to 104857600 bytes', () => {
    expect(parseSizeLimit('100')).toEqual({ bytes: 104857600 });
  });

  it('returns 1MB with invalid flag for invalid input', () => {
    expect(parseSizeLimit('invalid')).toEqual({ bytes: 1048576, invalid: true });
  });

  it('parses "2MB" case insensitively', () => {
    expect(parseSizeLimit('2MB')).toEqual({ bytes: 2097152 });
  });

  it('parses "500KB" case insensitively', () => {
    expect(parseSizeLimit('500KB')).toEqual({ bytes: 512000 });
  });
});

// =============================================================================
// formatDate
// =============================================================================
describe('formatDate', () => {
  it('formats date as DD.MM.YYYY HH:MM:SS', () => {
    const date = new Date(2026, 0, 15, 14, 30, 45); // Jan 15, 2026, 14:30:45
    expect(formatDate(date)).toBe('15.01.2026 14:30:45');
  });

  it('pads single-digit day and month with zeros', () => {
    const date = new Date(2026, 2, 5, 9, 5, 3); // Mar 5, 2026, 09:05:03
    expect(formatDate(date)).toBe('05.03.2026 09:05:03');
  });

  it('handles midnight correctly', () => {
    const date = new Date(2026, 11, 31, 0, 0, 0); // Dec 31, 2026, 00:00:00
    expect(formatDate(date)).toBe('31.12.2026 00:00:00');
  });
});

// =============================================================================
// escapeHtml
// =============================================================================
describe('escapeHtml', () => {
  it('escapes & to &amp;', () => {
    expect(escapeHtml('foo & bar')).toBe('foo &amp; bar');
  });

  it('escapes < to &lt;', () => {
    expect(escapeHtml('foo < bar')).toBe('foo &lt; bar');
  });

  it('escapes > to &gt;', () => {
    expect(escapeHtml('foo > bar')).toBe('foo &gt; bar');
  });

  it('escapes combined HTML special chars', () => {
    expect(escapeHtml('<div>&</div>')).toBe('&lt;div&gt;&amp;&lt;/div&gt;');
  });

  it('returns unchanged string without special chars', () => {
    expect(escapeHtml('hello world')).toBe('hello world');
  });
});

// =============================================================================
// colorize
// =============================================================================
describe('colorize', () => {
  const mockColorFunc = (s) => `[colored]${s}[/colored]`;

  it('returns plain string when silent=true', () => {
    expect(colorize('test', mockColorFunc, { silent: true })).toBe('test');
  });

  it('returns plain string when noColor=true', () => {
    expect(colorize('test', mockColorFunc, { noColor: true })).toBe('test');
  });

  it('applies color function when both are false', () => {
    expect(colorize('test', mockColorFunc, { silent: false, noColor: false })).toBe('[colored]test[/colored]');
  });

  it('applies color function when options are empty', () => {
    expect(colorize('test', mockColorFunc, {})).toBe('[colored]test[/colored]');
  });
});

// =============================================================================
// buildTree
// =============================================================================
describe('buildTree', () => {
  it('builds tree from single file', () => {
    const result = buildTree(['Users/test/file.js']);
    expect(result).toHaveProperty('Users');
    expect(result.Users).toHaveProperty('test');
    expect(result.Users.test).toHaveProperty('file.js');
  });

  it('builds tree from multiple files in same directory', () => {
    const result = buildTree(['src/a.js', 'src/b.js']);
    expect(result.src).toHaveProperty('a.js');
    expect(result.src).toHaveProperty('b.js');
  });

  it('builds tree from nested directories', () => {
    const result = buildTree(['a/b/c/file.js', 'a/b/other.js']);
    expect(result.a.b.c).toHaveProperty('file.js');
    expect(result.a.b).toHaveProperty('other.js');
  });

  it('returns empty object for empty array', () => {
    expect(buildTree([])).toEqual({});
  });
});

// =============================================================================
// getTreeStrings
// =============================================================================
describe('getTreeStrings', () => {
  it('generates tree strings for simple tree', () => {
    const tree = { 'file.js': {} };
    const result = getTreeStrings(tree, { noColor: true }, '');
    expect(result.rawTree).toContain('└── file.js');
  });

  it('generates tree strings with proper connectors for multiple items', () => {
    const tree = { 'a.js': {}, 'b.js': {} };
    const result = getTreeStrings(tree, { noColor: true }, '');
    expect(result.rawTree).toContain('├── a.js');
    expect(result.rawTree).toContain('└── b.js');
  });

  it('generates nested tree with correct prefixes', () => {
    const tree = { 'src': { 'file.js': {} } };
    const result = getTreeStrings(tree, { noColor: true }, '');
    expect(result.rawTree).toContain('└── src');
    expect(result.rawTree).toContain('    └── file.js');
  });
});

// =============================================================================
// transformContent
// =============================================================================
describe('transformContent', () => {
  const fixedDate = new Date(2026, 0, 31, 12, 0, 0);

  it('transforms raw content with header and footer', () => {
    const result = transformContent('content', 'file.js', '', {}, fixedDate);
    expect(result.resourceName).toBe('file.js');
    expect(result.isURL).toBe(false);
    expect(result.rawContent).toBe('content');
    expect(result.header).toContain('my current file.js');
    expect(result.footer).toContain('end of file.js');
  });

  it('applies tiny transformation when tiny=true', () => {
    const result = transformContent('foo   bar\n\nbaz', 'file.js', '', { tiny: true }, fixedDate);
    expect(result.rawContent).toBe('foo bar baz');
  });

  it('identifies URL resources correctly', () => {
    const result = transformContent('content', 'https://example.com', '', {}, fixedDate);
    expect(result.isURL).toBe(true);
    expect(result.header).toContain('current https://example.com');
  });

  it('prepends prefix content', () => {
    const result = transformContent('content', 'file.js', 'PREFIX:', {}, fixedDate);
    expect(result.prefixContent).toBe('PREFIX:');
    expect(result.finalRaw).toContain('PREFIX:');
  });
});

// =============================================================================
// formatJson
// =============================================================================
describe('formatJson', () => {
  it('formats entries as JSON array', () => {
    const entries = [{ resourceName: 'file.js', rawContent: 'code' }];
    const result = formatJson(entries);
    const parsed = JSON.parse(result);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].resource).toBe('file.js');
    expect(parsed[0].content).toBe('code');
  });

  it('includes stats when present', () => {
    const entries = [{ resourceName: 'file.js', rawContent: 'code', size: 1024, lineCount: 10, mtime: 'date' }];
    const result = formatJson(entries);
    const parsed = JSON.parse(result);
    expect(parsed[0].sizeBytes).toBe(1024);
    expect(parsed[0].lineCount).toBe(10);
    expect(parsed[0].modifiedTime).toBe('date');
  });

  it('returns empty array for empty entries', () => {
    expect(formatJson([])).toBe('[]');
  });
});

// =============================================================================
// formatTxt
// =============================================================================
describe('formatTxt', () => {
  it('formats entries as plain text', () => {
    const entries = [{ resourceName: 'file.js', rawContent: 'code', isURL: false }];
    const result = formatTxt(entries, {});
    expect(result).toContain('File: file.js');
    expect(result).toContain('code');
  });

  it('includes stats when stats=true', () => {
    const entries = [{ resourceName: 'file.js', rawContent: 'code', isURL: false, size: 1024, lineCount: 10, mtime: 'date' }];
    const result = formatTxt(entries, { stats: true });
    expect(result).toContain('[Stats]');
    expect(result).toContain('1.00KB');
  });

  it('uses ? for missing lineCount and mtime', () => {
    const entries = [{ resourceName: 'file.js', rawContent: 'code', isURL: false, size: 1024 }];
    const result = formatTxt(entries, { stats: true });
    expect(result).toContain('lines=?');
    expect(result).toContain('mod=?');
  });

  it('skips stats for URL resources', () => {
    const entries = [{ resourceName: 'https://example.com', rawContent: 'content', isURL: true, size: 1024 }];
    const result = formatTxt(entries, { stats: true });
    expect(result).not.toContain('[Stats]');
  });
});

// =============================================================================
// formatHtml
// =============================================================================
describe('formatHtml', () => {
  it('formats entries as HTML document', () => {
    const entries = [{ resourceName: 'file.js', rawContent: 'code', isURL: false }];
    const result = formatHtml(entries, {});
    expect(result).toContain('<!DOCTYPE html>');
    expect(result).toContain('<h2>file.js</h2>');
    expect(result).toContain('<pre>');
    expect(result).toContain('code');
  });

  it('escapes HTML in content', () => {
    const entries = [{ resourceName: 'file.js', rawContent: '<script>', isURL: false }];
    const result = formatHtml(entries, {});
    expect(result).toContain('&lt;script&gt;');
    expect(result).not.toContain('<script>');
  });

  it('includes stats when stats=true', () => {
    const entries = [{ resourceName: 'file.js', rawContent: 'code', isURL: false, size: 2048, lineCount: 25, mtime: '2026-01-31' }];
    const result = formatHtml(entries, { stats: true });
    expect(result).toContain('[Stats]');
    expect(result).toContain('2.00KB');
    expect(result).toContain('lines=25');
  });

  it('uses ? for missing lineCount and mtime', () => {
    const entries = [{ resourceName: 'file.js', rawContent: 'code', isURL: false, size: 2048 }];
    const result = formatHtml(entries, { stats: true });
    expect(result).toContain('lines=?');
    expect(result).toContain('mod=?');
  });

  it('skips stats for URL resources', () => {
    const entries = [{ resourceName: 'https://example.com', rawContent: 'content', isURL: true, size: 1024 }];
    const result = formatHtml(entries, { stats: true });
    expect(result).not.toContain('[Stats]');
  });
});

// =============================================================================
// formatMarkdown
// =============================================================================
describe('formatMarkdown', () => {
  it('formats entries as markdown', () => {
    const entries = [{
      resourceName: 'file.js',
      rawContent: 'code',
      isURL: false,
      finalRaw: 'PREFIX\nHEADER\ncode\nFOOTER'
    }];
    const result = formatMarkdown(entries, {});
    expect(result).toBe('PREFIX\nHEADER\ncode\nFOOTER');
  });

  it('appends stats when stats=true', () => {
    const entries = [{
      resourceName: 'file.js',
      rawContent: 'code',
      isURL: false,
      finalRaw: 'content',
      size: 2048,
      lineCount: 20
    }];
    const result = formatMarkdown(entries, { stats: true });
    expect(result).toContain('[Stats]');
    expect(result).toContain('2.00KB');
  });

  it('uses ? for missing lineCount and mtime', () => {
    const entries = [{
      resourceName: 'file.js',
      rawContent: 'code',
      isURL: false,
      finalRaw: 'content',
      size: 1024
    }];
    const result = formatMarkdown(entries, { stats: true });
    expect(result).toContain('lines=?');
    expect(result).toContain('mod=?');
  });

  it('skips stats for URL resources', () => {
    const entries = [{
      resourceName: 'https://example.com',
      rawContent: 'content',
      isURL: true,
      finalRaw: 'content',
      size: 1024
    }];
    const result = formatMarkdown(entries, { stats: true });
    expect(result).not.toContain('[Stats]');
  });
});

// =============================================================================
// isUrl
// =============================================================================
describe('isUrl', () => {
  it('returns true for http:// URLs', () => {
    expect(isUrl('http://example.com')).toBe(true);
  });

  it('returns true for https:// URLs', () => {
    expect(isUrl('https://example.com')).toBe(true);
  });

  it('returns false for file paths', () => {
    expect(isUrl('/path/to/file.js')).toBe(false);
  });

  it('returns false for relative paths', () => {
    expect(isUrl('./file.js')).toBe(false);
  });
});

// =============================================================================
// parsePredefinedLines
// =============================================================================
describe('parsePredefinedLines', () => {
  it('splits content by newlines', () => {
    expect(parsePredefinedLines('a\nb\nc')).toEqual(['a', 'b', 'c']);
  });

  it('trims whitespace from lines', () => {
    expect(parsePredefinedLines('  a  \n  b  ')).toEqual(['a', 'b']);
  });

  it('filters empty lines', () => {
    expect(parsePredefinedLines('a\n\nb\n\n')).toEqual(['a', 'b']);
  });

  it('filters comment lines starting with #', () => {
    expect(parsePredefinedLines('a\n# comment\nb')).toEqual(['a', 'b']);
  });
});

// =============================================================================
// applyTiny
// =============================================================================
describe('applyTiny', () => {
  it('collapses multiple spaces', () => {
    expect(applyTiny('foo   bar')).toBe('foo bar');
  });

  it('collapses newlines', () => {
    expect(applyTiny('foo\n\nbar')).toBe('foo bar');
  });

  it('trims leading/trailing whitespace', () => {
    expect(applyTiny('  foo  ')).toBe('foo');
  });

  it('handles tabs and mixed whitespace', () => {
    expect(applyTiny('foo\t\t  \nbar')).toBe('foo bar');
  });
});

// =============================================================================
// countLines
// =============================================================================
describe('countLines', () => {
  it('counts single line as 1', () => {
    expect(countLines('hello')).toBe(1);
  });

  it('counts multiple lines correctly', () => {
    expect(countLines('a\nb\nc')).toBe(3);
  });

  it('counts empty string as 1 line', () => {
    expect(countLines('')).toBe(1);
  });
});

// =============================================================================
// bytesToMB / bytesToKB
// =============================================================================
describe('bytesToMB', () => {
  it('converts bytes to MB', () => {
    expect(bytesToMB(1048576)).toBe(1);
  });

  it('converts 2MB correctly', () => {
    expect(bytesToMB(2097152)).toBe(2);
  });
});

describe('bytesToKB', () => {
  it('converts bytes to KB', () => {
    expect(bytesToKB(1024)).toBe(1);
  });

  it('converts 512KB correctly', () => {
    expect(bytesToKB(524288)).toBe(512);
  });
});

// =============================================================================
// makeRecursivePattern
// =============================================================================
describe('makeRecursivePattern', () => {
  it('returns pattern unchanged if already contains **', () => {
    expect(makeRecursivePattern('**/*.js')).toBe('**/*.js');
  });

  it('converts ./ prefix to ./**/', () => {
    expect(makeRecursivePattern('./file.js')).toBe('./**/file.js');
  });

  it('prepends **/ to simple patterns', () => {
    expect(makeRecursivePattern('*.js')).toBe('**/*.js');
  });

  it('returns pattern unchanged if starts with **/', () => {
    expect(makeRecursivePattern('**/foo')).toBe('**/foo');
  });
});

// =============================================================================
// removeBackupFlag
// =============================================================================
describe('removeBackupFlag', () => {
  it('removes backup flag from options', () => {
    const result = removeBackupFlag({ backup: true, other: 'value' });
    expect(result).toEqual({ other: 'value' });
    expect(result).not.toHaveProperty('backup');
  });

  it('returns copy without mutating original', () => {
    const original = { backup: true, foo: 'bar' };
    const result = removeBackupFlag(original);
    expect(original).toHaveProperty('backup');
    expect(result).not.toHaveProperty('backup');
  });
});

// =============================================================================
// mergeOptions
// =============================================================================
describe('mergeOptions', () => {
  it('merges defaults with CLI options', () => {
    const defaults = { a: 1, b: 2 };
    const cli = { b: 3, c: 4 };
    expect(mergeOptions(defaults, cli)).toEqual({ a: 1, b: 3, c: 4 });
  });

  it('CLI options override defaults', () => {
    expect(mergeOptions({ x: 'default' }, { x: 'cli' })).toEqual({ x: 'cli' });
  });

  it('returns empty object when both empty', () => {
    expect(mergeOptions({}, {})).toEqual({});
  });
});

// =============================================================================
// Constants
// =============================================================================
describe('extendedBinaryExtensions', () => {
  it('includes common image extensions', () => {
    expect(extendedBinaryExtensions).toContain('.png');
    expect(extendedBinaryExtensions).toContain('.jpg');
    expect(extendedBinaryExtensions).toContain('.gif');
  });

  it('includes common document extensions', () => {
    expect(extendedBinaryExtensions).toContain('.pdf');
    expect(extendedBinaryExtensions).toContain('.docx');
  });

  it('includes archive extensions', () => {
    expect(extendedBinaryExtensions).toContain('.zip');
    expect(extendedBinaryExtensions).toContain('.tar');
  });
});

describe('defaultIgnores', () => {
  it('includes node_modules', () => {
    expect(defaultIgnores).toContain('node_modules/**');
  });

  it('includes package-lock.json', () => {
    expect(defaultIgnores).toContain('package-lock.json');
  });

  it('includes dotfiles patterns', () => {
    expect(defaultIgnores).toContain('.*');
    expect(defaultIgnores).toContain('**/.*');
  });
});
