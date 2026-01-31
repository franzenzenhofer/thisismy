/**
 * Pure functions extracted from thisismy.js for testability
 * All functions in this module have NO side effects
 *
 * @module pure
 */

import path from 'path';

/** @type {string[]} Extended list of binary file extensions to ignore */
export const extendedBinaryExtensions = [
  '.png', '.jpg', '.jpeg', '.gif', '.bmp', '.tiff', '.webp', '.ico', '.heic',
  '.raw', '.psd', '.ai', '.eps', '.indd', '.cr2', '.nef', '.arw', '.dng', '.orf',
  '.pcx', '.tga', '.icns', '.jxr', '.wdp', '.hdp', '.jng', '.xcf', '.pgm', '.pbm',
  '.pdf', '.doc', '.docx', '.ppt', '.pptx', '.xls', '.xlsx', '.odt', '.ods', '.odp',
  '.pages', '.numbers', '.key', '.pub', '.one', '.mpp', '.vsd', '.vsdx', '.wp', '.wpd',
  '.zip', '.rar', '.7z', '.gz', '.bz2', '.tar', '.xz', '.tgz', '.dmg', '.iso',
  '.cab', '.bz', '.tbz', '.tbz2', '.lz', '.rz', '.lzma', '.tlz', '.txz', '.sit',
  '.mp3', '.mp4', '.wav', '.aac', '.m4a', '.ogg', '.flac', '.wma', '.mov', '.avi',
  '.mkv', '.flv', '.webm', '.vob', '.wmv', '.mpg', '.mpeg', '.m4v', '.3gp',
  '.m2ts', '.mts', '.qt', '.rm', '.rmvb', '.asf', '.divx', '.m2v', '.ogv', '.dv',
  '.exe', '.dll', '.so', '.dylib', '.bin', '.apk', '.ipa', '.app', '.msi', '.deb',
  '.rpm', '.pkg', '.pyc', '.pyo', '.pyd', '.o', '.ko', '.sys', '.cpl', '.drv',
  '.framework', '.bundle', '.xpi', '.crx', '.plugin', '.air', '.appx', '.snap',
  '.ttf', '.otf', '.woff', '.woff2', '.eot', '.pfm', '.pfb', '.pcf', '.fon', '.tfm',
  '.bak', '.pyc', '.pyo', '.o', '.obj', '.lib', '.a', '.class', '.jar',
  '.dat', '.db', '.sqlite', '.mdb', '.accdb', '.ldf', '.mdf', '.ndf', '.frm', '.ibd',
  '.sav', '.gho', '.wim', '.qcow', '.vdi', '.vmdk', '.hdd',
  '.sketch', '.fig', '.xd', '.blend', '.c4d', '.max', '.mb', '.ma', '.hip', '.hda',
  '.zbr', '.zpr', '.stl', '.obj', '.fbx', '.dae', '.3ds', '.dwg', '.dxf', '.skp',
  '.cache', '.idx', '.pack', '.sqlite3', '.myd', '.myi', '.gdb', '.fdb'
];

/** @type {string[]} Default ignore patterns */
export const defaultIgnores = [
  'node_modules/**',
  'package-lock.json',
  '.*',
  '**/.*',
  ...extendedBinaryExtensions.map((ext) => `*${ext}`)
];

/**
 * Parse size limit string into bytes
 * @param {string|undefined} limitArg - Size limit like "2mb", "500kb", "no"
 * @returns {{ bytes: number|undefined, invalid?: boolean }}
 */
export function parseSizeLimit(limitArg) {
  if (!limitArg) {
    return { bytes: 1024 * 1024 };
  }
  if (limitArg.toLowerCase() === 'no') {
    return { bytes: undefined };
  }
  const regex = /^(\d+(?:\.\d+)?)(kb|mb)?$/i;
  const match = limitArg.match(regex);
  if (!match) {
    return { bytes: 1024 * 1024, invalid: true };
  }
  const val = parseFloat(match[1]);
  const unit = match[2] ? match[2].toLowerCase() : 'mb';
  if (unit === 'kb') {
    return { bytes: Math.round(val * 1024) };
  }
  return { bytes: Math.round(val * 1024 * 1024) };
}

/**
 * Format Date to DD.MM.YYYY HH:MM:SS
 * @param {Date} d - Date to format
 * @returns {string}
 */
export function formatDate(d) {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `${dd}.${mm}.${yyyy} ${hh}:${min}:${ss}`;
}

/**
 * Escape HTML special characters
 * @param {string} str - String to escape
 * @returns {string}
 */
export function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Apply color function or return plain string
 * @param {string} str - String to colorize
 * @param {Function} colorFunc - Chalk color function
 * @param {Object} options - Options with silent/noColor
 * @returns {string}
 */
export function colorize(str, colorFunc, options) {
  if (options.silent || options.noColor) return str;
  return colorFunc(str);
}

/**
 * Build tree structure from file paths
 * @param {string[]} files - Array of file paths
 * @returns {Object}
 */
export function buildTree(files) {
  const root = {};
  for (const f of files) {
    const parts = f.split(path.sep);
    let current = root;
    for (const p of parts) {
      if (!current[p]) current[p] = {};
      current = current[p];
    }
  }
  return root;
}

/**
 * Get tree string representations
 * @param {Object} node - Tree node
 * @param {Object} options - Options
 * @param {string} prefix - Current prefix
 * @returns {{ rawTree: string, coloredTree: string }}
 */
export function getTreeStrings(node, options, prefix) {
  let rawTree = '';
  let coloredTree = '';
  const keys = Object.keys(node).sort();
  keys.forEach((key, idx) => {
    const isLast = idx === keys.length - 1;
    const connector = isLast ? '└── ' : '├── ';
    rawTree += `${prefix}${connector}${key}\n`;
    const colorFunc = (s) => s;
    coloredTree += prefix +
      colorize(connector, colorFunc, options) +
      colorize(key, colorFunc, options) + '\n';
    const nextPrefix = prefix + (isLast ? '    ' : '│   ');
    const sub = getTreeStrings(node[key], options, nextPrefix);
    rawTree += sub.rawTree;
    coloredTree += sub.coloredTree;
  });
  return { rawTree, coloredTree };
}

/**
 * Transform raw content into formatted entry
 * @param {string} raw - Raw content
 * @param {string} resourceName - Resource name
 * @param {string} prefixContent - Prefix
 * @param {Object} options - Options
 * @param {Date} [now] - Current date (for testability)
 * @returns {Object}
 */
export function transformContent(raw, resourceName, prefixContent, options, now = new Date()) {
  const dateStr = formatDate(now);
  const isURL = resourceName.startsWith('http');
  let content = raw;
  if (options.tiny) {
    content = applyTiny(content);
  }
  const header = `\n\nThis is the ${isURL ? 'current' : 'my current'} ${resourceName} at ${dateStr}\n\n`;
  const footer = `\n\nThis is the end of ${resourceName}\n\n`;
  const finalRaw = prefixContent + header + content + footer;
  return { resourceName, isURL, rawContent: content, prefixContent, header, footer, finalRaw };
}

/**
 * Format entries as JSON
 * @param {Object[]} entries
 * @returns {string}
 */
export function formatJson(entries) {
  const arr = entries.map((e) => {
    const o = { resource: e.resourceName, content: e.rawContent };
    if (typeof e.size === 'number') o.sizeBytes = e.size;
    if (typeof e.lineCount === 'number') o.lineCount = e.lineCount;
    if (e.mtime) o.modifiedTime = e.mtime;
    return o;
  });
  return JSON.stringify(arr, null, 2);
}

/**
 * Format entries as plain text
 * @param {Object[]} entries
 * @param {Object} options
 * @returns {string}
 */
export function formatTxt(entries, options) {
  let out = '';
  for (const e of entries) {
    out += `File: ${e.resourceName}\n${e.rawContent}\n`;
    if (options.stats && !e.isURL && typeof e.size === 'number') {
      out += `[Stats] lines=${e.lineCount || '?'} size=${bytesToKB(e.size).toFixed(2)}KB mod=${e.mtime || '?'}\n`;
    }
    out += '\n';
  }
  return out;
}

/**
 * Format entries as HTML
 * @param {Object[]} entries
 * @param {Object} options
 * @returns {string}
 */
export function formatHtml(entries, options) {
  let html = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>thisismy Output</title></head><body>\n';
  for (const e of entries) {
    html += `<h2>${escapeHtml(e.resourceName)}</h2>\n<pre>\n${escapeHtml(e.rawContent)}\n</pre>\n`;
    if (options.stats && !e.isURL && typeof e.size === 'number') {
      html += `<p>[Stats] lines=${e.lineCount || '?'}, size=${bytesToKB(e.size).toFixed(2)}KB, mod=${e.mtime || '?'} </p>\n`;
    }
  }
  html += '</body></html>\n';
  return html;
}

/**
 * Format entries as Markdown
 * @param {Object[]} entries
 * @param {Object} options
 * @returns {string}
 */
export function formatMarkdown(entries, options) {
  let out = '';
  for (const e of entries) {
    out += e.finalRaw;
    if (options.stats && !e.isURL && typeof e.size === 'number') {
      out += `\n[Stats] lines=${e.lineCount || '?'}, size=${bytesToKB(e.size).toFixed(2)}KB, mod=${e.mtime || '?'}\n`;
    }
  }
  return out;
}

/**
 * Check if resource is a URL
 * @param {string} resource
 * @returns {boolean}
 */
export function isUrl(resource) {
  return resource.startsWith('http://') || resource.startsWith('https://');
}

/**
 * Parse predefined file lines
 * @param {string} fileContent
 * @returns {string[]}
 */
export function parsePredefinedLines(fileContent) {
  return fileContent.split('\n').map((x) => x.trim()).filter((x) => x.length > 0 && !x.startsWith('#'));
}

/**
 * Collapse whitespace
 * @param {string} content
 * @returns {string}
 */
export function applyTiny(content) {
  return content.replace(/\s+/g, ' ').trim();
}

/**
 * Count lines in content
 * @param {string} content
 * @returns {number}
 */
export function countLines(content) {
  return (content.match(/\n/g) || []).length + 1;
}

/**
 * Convert bytes to MB
 * @param {number} bytes
 * @returns {number}
 */
export function bytesToMB(bytes) {
  return bytes / (1024 * 1024);
}

/**
 * Convert bytes to KB
 * @param {number} bytes
 * @returns {number}
 */
export function bytesToKB(bytes) {
  return bytes / 1024;
}

/**
 * Make glob pattern recursive
 * @param {string} pattern
 * @returns {string}
 */
export function makeRecursivePattern(pattern) {
  if (pattern.includes('**')) return pattern;
  if (pattern.startsWith('./')) return `./**/${pattern.slice(2)}`;
  if (pattern.startsWith('**/')) return pattern;
  return `**/${pattern}`;
}

/**
 * Remove backup flag from options
 * @param {Object} options
 * @returns {Object}
 */
export function removeBackupFlag(options) {
  const result = { ...options };
  delete result.backup;
  return result;
}

/**
 * Merge default options with CLI options
 * @param {Object} defaults
 * @param {Object} cliOptions
 * @returns {Object}
 */
export function mergeOptions(defaults, cliOptions) {
  return { ...defaults, ...cliOptions };
}
