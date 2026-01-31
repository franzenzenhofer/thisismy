/**
 * Type definitions for thisismy v2026-1
 * @module types
 */
export interface SizeLimitResult {
    bytes: number | undefined;
    invalid?: boolean;
}
export interface ColorizeOptions {
    silent?: boolean;
    noColor?: boolean;
}
export interface TreeNode {
    [key: string]: TreeNode;
}
export interface TreeStringsResult {
    rawTree: string;
    coloredTree: string;
}
export interface TransformOptions {
    tiny?: boolean;
}
export interface TransformResult {
    resourceName: string;
    isURL: boolean;
    rawContent: string;
    prefixContent: string;
    header: string;
    footer: string;
    finalRaw: string;
}
export interface Entry {
    resourceName: string;
    rawContent: string;
    isURL?: boolean;
    finalRaw?: string;
    size?: number;
    lineCount?: number;
    mtime?: string | Date;
}
export interface FormatOptions {
    stats?: boolean;
    silent?: boolean;
}
export type ColorFunc = (str: string) => string;
//# sourceMappingURL=types.d.ts.map