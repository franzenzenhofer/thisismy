/**
 * Colorize function for terminal output
 * @module colorize
 */

import type { ColorizeOptions, ColorFunc } from './types.js';

export function colorize(str: string, colorFunc: ColorFunc, options: ColorizeOptions): string {
  if (options.silent || options.noColor) return str;
  return colorFunc(str);
}
