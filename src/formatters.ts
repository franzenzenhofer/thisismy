/**
 * Output formatters (JSON, TXT, HTML, Markdown)
 * @module formatters
 */

import type { Entry, FormatOptions } from './types.js';
import { escapeHtml } from './strings.js';
import { bytesToKB } from './size.js';

export function formatJson(entries: Entry[]): string {
  const arr = entries.map((e) => {
    const o: Record<string, unknown> = { resource: e.resourceName, content: e.rawContent };
    if (typeof e.size === 'number') o.sizeBytes = e.size;
    if (typeof e.lineCount === 'number') o.lineCount = e.lineCount;
    if (e.mtime) o.modifiedTime = e.mtime;
    return o;
  });
  return JSON.stringify(arr, null, 2);
}

export function formatTxt(entries: Entry[], options: FormatOptions): string {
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

export function formatHtml(entries: Entry[], options: FormatOptions): string {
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

export function formatMarkdown(entries: Entry[], options: FormatOptions): string {
  let out = '';
  for (const e of entries) {
    out += e.finalRaw || '';
    if (options.stats && !e.isURL && typeof e.size === 'number') {
      out += `\n[Stats] lines=${e.lineCount || '?'}, size=${bytesToKB(e.size).toFixed(2)}KB, mod=${e.mtime || '?'}\n`;
    }
  }
  return out;
}
