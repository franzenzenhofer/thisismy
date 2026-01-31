/**
 * Content transformation function
 * @module transform
 */
import { formatDate } from './strings.js';
import { applyTiny } from './strings.js';
export function transformContent(raw, resourceName, prefixContent, options, now = new Date()) {
    const dateStr = formatDate(now);
    const isURL = resourceName.startsWith('http');
    let content = raw;
    if (options.tiny) {
        content = applyTiny(content);
    }
    const header = `\n\nThis is the ${isURL ? 'current' : 'my current'} ${resourceName} at ${dateStr}\n\n`;
    const footer = `\n\nThis is the end of ${resourceName}\n\n`;
    const finalRaw = prefixContent + header + content + footer;
    return { resourceName, isURL, rawContent: content, prefixContent, header, footer, finalRaw };
}
//# sourceMappingURL=transform.js.map