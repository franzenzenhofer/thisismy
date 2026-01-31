/**
 * URL detection and parsing functions
 * @module url
 */

export function isUrl(resource: string): boolean {
  return resource.startsWith('http://') || resource.startsWith('https://');
}

export function parsePredefinedLines(fileContent: string): string[] {
  return fileContent
    .split('\n')
    .map((x) => x.trim())
    .filter((x) => x.length > 0 && !x.startsWith('#'));
}
