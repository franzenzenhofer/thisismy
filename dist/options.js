/**
 * Options manipulation functions
 * @module options
 */
export function removeBackupFlag(options) {
    const result = { ...options };
    delete result.backup;
    return result;
}
export function mergeOptions(defaults, cliOptions) {
    return { ...defaults, ...cliOptions };
}
//# sourceMappingURL=options.js.map