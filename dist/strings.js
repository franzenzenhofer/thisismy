/**
 * String manipulation functions
 * @module strings
 */
export function formatDate(d) {
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    return `${dd}.${mm}.${yyyy} ${hh}:${min}:${ss}`;
}
export function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
export function applyTiny(content) {
    return content.replace(/\s+/g, ' ').trim();
}
export function countLines(content) {
    return (content.match(/\n/g) || []).length + 1;
}
//# sourceMappingURL=strings.js.map