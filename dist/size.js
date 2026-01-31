/**
 * Size parsing and conversion functions
 * @module size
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
export function bytesToMB(bytes) {
    return bytes / (1024 * 1024);
}
export function bytesToKB(bytes) {
    return bytes / 1024;
}
//# sourceMappingURL=size.js.map