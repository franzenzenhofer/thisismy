/**
 * Tree building and rendering functions
 * @module tree
 */
import path from 'path';
import { colorize } from './colorize.js';
export function buildTree(files) {
    const root = {};
    for (const f of files) {
        const parts = f.split(path.sep);
        let current = root;
        for (const p of parts) {
            if (!current[p])
                current[p] = {};
            current = current[p];
        }
    }
    return root;
}
export function getTreeStrings(node, options, prefix) {
    let rawTree = '';
    let coloredTree = '';
    const keys = Object.keys(node).sort();
    const identityColor = (s) => s;
    keys.forEach((key, idx) => {
        const isLast = idx === keys.length - 1;
        const connector = isLast ? '└── ' : '├── ';
        rawTree += `${prefix}${connector}${key}\n`;
        coloredTree += prefix +
            colorize(connector, identityColor, options) +
            colorize(key, identityColor, options) + '\n';
        const nextPrefix = prefix + (isLast ? '    ' : '│   ');
        const sub = getTreeStrings(node[key], options, nextPrefix);
        rawTree += sub.rawTree;
        coloredTree += sub.coloredTree;
    });
    return { rawTree, coloredTree };
}
//# sourceMappingURL=tree.js.map