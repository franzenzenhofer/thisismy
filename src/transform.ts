/**
 * Content transformation function
 * @module transform
 */

import type { TransformOptions, TransformResult } from './types.js';
import { formatDate } from './strings.js';
import { applyTiny } from './strings.js';

export function transformContent(
  raw: string,
  resourceName: string,
  prefixContent: string,
  options: TransformOptions,
  now: Date = new Date()
): TransformResult {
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
