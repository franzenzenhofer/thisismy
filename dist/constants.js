/**
 * Constants for thisismy v2026-1
 * @module constants
 */
export const extendedBinaryExtensions = [
    '.png', '.jpg', '.jpeg', '.gif', '.bmp', '.tiff', '.webp', '.ico', '.heic',
    '.raw', '.psd', '.ai', '.eps', '.indd', '.cr2', '.nef', '.arw', '.dng', '.orf',
    '.pcx', '.tga', '.icns', '.jxr', '.wdp', '.hdp', '.jng', '.xcf', '.pgm', '.pbm',
    '.pdf', '.doc', '.docx', '.ppt', '.pptx', '.xls', '.xlsx', '.odt', '.ods', '.odp',
    '.pages', '.numbers', '.key', '.pub', '.one', '.mpp', '.vsd', '.vsdx', '.wp', '.wpd',
    '.zip', '.rar', '.7z', '.gz', '.bz2', '.tar', '.xz', '.tgz', '.dmg', '.iso',
    '.cab', '.bz', '.tbz', '.tbz2', '.lz', '.rz', '.lzma', '.tlz', '.txz', '.sit',
    '.mp3', '.mp4', '.wav', '.aac', '.m4a', '.ogg', '.flac', '.wma', '.mov', '.avi',
    '.mkv', '.flv', '.webm', '.vob', '.wmv', '.mpg', '.mpeg', '.m4v', '.3gp',
    '.m2ts', '.mts', '.qt', '.rm', '.rmvb', '.asf', '.divx', '.m2v', '.ogv', '.dv',
    '.exe', '.dll', '.so', '.dylib', '.bin', '.apk', '.ipa', '.app', '.msi', '.deb',
    '.rpm', '.pkg', '.pyc', '.pyo', '.pyd', '.o', '.ko', '.sys', '.cpl', '.drv',
    '.framework', '.bundle', '.xpi', '.crx', '.plugin', '.air', '.appx', '.snap',
    '.ttf', '.otf', '.woff', '.woff2', '.eot', '.pfm', '.pfb', '.pcf', '.fon', '.tfm',
    '.bak', '.pyc', '.pyo', '.o', '.obj', '.lib', '.a', '.class', '.jar',
    '.dat', '.db', '.sqlite', '.mdb', '.accdb', '.ldf', '.mdf', '.ndf', '.frm', '.ibd',
    '.sav', '.gho', '.wim', '.qcow', '.vdi', '.vmdk', '.hdd',
    '.sketch', '.fig', '.xd', '.blend', '.c4d', '.max', '.mb', '.ma', '.hip', '.hda',
    '.zbr', '.zpr', '.stl', '.obj', '.fbx', '.dae', '.3ds', '.dwg', '.dxf', '.skp',
    '.cache', '.idx', '.pack', '.sqlite3', '.myd', '.myi', '.gdb', '.fdb'
];
export const defaultIgnores = [
    'node_modules/**',
    'package-lock.json',
    '.*',
    '**/.*',
    ...extendedBinaryExtensions.map((ext) => `*${ext}`)
];
//# sourceMappingURL=constants.js.map