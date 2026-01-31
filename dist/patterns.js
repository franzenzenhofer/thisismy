/**
 * Glob pattern functions
 * @module patterns
 */
export function makeRecursivePattern(pattern) {
    if (pattern.includes('**'))
        return pattern;
    if (pattern.startsWith('./'))
        return `./**/${pattern.slice(2)}`;
    if (pattern.startsWith('**/'))
        return pattern;
    return `**/${pattern}`;
}
//# sourceMappingURL=patterns.js.map