/**
 * Colorize function for terminal output
 * @module colorize
 */
export function colorize(str, colorFunc, options) {
    if (options.silent || options.noColor)
        return str;
    return colorFunc(str);
}
//# sourceMappingURL=colorize.js.map