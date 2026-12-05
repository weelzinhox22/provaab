import { esc } from './ui.js';

export function cleanMarkdown(text) {
  return String(text ?? '').replaceAll('\r\n', '\n')
    .replace(/\\([*_`>#|])/g, '$1')
    .replace(/&#x20;|&#32;|&nbsp;/gi, ' ');
}

export function inlineMarkdown(text) {
  const value = cleanMarkdown(text);
  const token = /(\*\*[^*\n]+\*\*|`[^`\n]+`|\*[^*\n]+\*|https?:\/\/[^\s<>"')\]]+)/g;
  return value.split(token).map(part => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return '<strong>' + esc(part.slice(2, -2)) + '</strong>';
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return '<em>' + esc(part.slice(1, -1)) + '</em>';
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) return '<code>' + esc(part.slice(1, -1)) + '</code>';
    if (/^https?:\/\/[^\s]+$/.test(part)) {
      const url = part.replace(/[.,;]+$/, '');
      return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(url) + '</a>' + esc(part.slice(url.length));
    }
    return esc(part);
  }).join('');
}

const tableRow = line => line.trim().split('|').slice(1, -1).map(text => text.trim());
const tableDivider = line => /^\s*\|(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(line || '');

export function markdown(text, level = 3) {
  const blocks = cleanMarkdown(text).trim().split(/\n\s*\n/);
  return blocks.map(block => {
    const lines = block.split('\n').map(line => line.trim());
    if (lines[0]?.startsWith('|') && tableDivider(lines[1])) {
      const header = tableRow(lines[0]);
      const rows = lines.slice(2).map(tableRow);
      return '<div class="table-wrap" tabindex="0"><table><thead><tr>' + header.map(cell => '<th scope="col">' + inlineMarkdown(cell) + '</th>').join('') +
        '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map(cell => '<td>' + inlineMarkdown(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    }
    if (lines.every(line => /^\d+\. /.test(line))) return '<ol>' + lines.map(line => '<li>' + inlineMarkdown(line.replace(/^\d+\. /, '')) + '</li>').join('') + '</ol>';
    if (lines.every(line => /^[-*] /.test(line))) return '<ul>' + lines.map(line => '<li>' + inlineMarkdown(line.slice(2)) + '</li>').join('') + '</ul>';
    if (lines.every(line => /^> ?/.test(line))) return '<blockquote>' + markdown(lines.map(line => line.replace(/^> ?/, '')).join('\n'), level) + '</blockquote>';
    if (/^[-*_]{3,}$/.test(block.trim())) return '<hr>';
    if (lines[0]?.startsWith('#')) {
      const title = lines[0].match(/^#{1,6}\s+(.+)$/);
      if (title) return '<h' + level + '>' + inlineMarkdown(title[1]) + '</h' + level + '>' + markdown(lines.slice(1).join('\n'), level);
    }
    if (!block) return '';
    return '<p>' + lines.map(inlineMarkdown).join('<br>') + '</p>';
  }).join('');
}
