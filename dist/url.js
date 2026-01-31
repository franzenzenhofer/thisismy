/**
 * URL detection and parsing functions
 * @module url
 */
export function isUrl(resource) {
    return resource.startsWith('http://') || resource.startsWith('https://');
}
export function parsePredefinedLines(fileContent) {
    return fileContent
        .split('\n')
        .map((x) => x.trim())
        .filter((x) => x.length > 0 && !x.startsWith('#'));
}
//# sourceMappingURL=url.js.map