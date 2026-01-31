/**
 * Options manipulation functions
 * @module options
 */

export function removeBackupFlag<T extends { backup?: boolean }>(options: T): Omit<T, 'backup'> {
  const result = { ...options };
  delete result.backup;
  return result;
}

export function mergeOptions<T extends object, U extends object>(defaults: T, cliOptions: U): T & U {
  return { ...defaults, ...cliOptions };
}
