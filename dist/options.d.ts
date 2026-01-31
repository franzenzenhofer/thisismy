/**
 * Options manipulation functions
 * @module options
 */
export declare function removeBackupFlag<T extends {
    backup?: boolean;
}>(options: T): Omit<T, 'backup'>;
export declare function mergeOptions<T extends object, U extends object>(defaults: T, cliOptions: U): T & U;
//# sourceMappingURL=options.d.ts.map