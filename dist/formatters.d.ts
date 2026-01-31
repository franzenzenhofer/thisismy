/**
 * Output formatters (JSON, TXT, HTML, Markdown)
 * @module formatters
 */
import type { Entry, FormatOptions } from './types.js';
export declare function formatJson(entries: Entry[]): string;
export declare function formatTxt(entries: Entry[], options: FormatOptions): string;
export declare function formatHtml(entries: Entry[], options: FormatOptions): string;
export declare function formatMarkdown(entries: Entry[], options: FormatOptions): string;
//# sourceMappingURL=formatters.d.ts.map