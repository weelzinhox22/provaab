export const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

const glyphs = {
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
  book: '<path d="M12 7v14M3 4h4a5 5 0 0 1 5 5 5 5 0 0 1 5-5h4v15h-4c-2 0-4 .4-5 2-1-1.6-3-2-5-2H3z"/>',
  file: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7m-7 4h7"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1A5.5 5.5 0 0 0 3.2 12l1 1 7.8 7.7 7.8-7.7 1-1a5.5 5.5 0 0 0 0-7.4Z"/><path d="M5 12h4l1.4-2.5 2 4 1.5-1.5H19"/>',
  cards: '<rect x="7" y="4" width="13" height="16" rx="2"/><path d="M4 17V7m7 3h5m-5 4h4"/>',
  game: '<path d="M7 7h10a4 4 0 0 1 4 3.5l.7 4.7c.3 2.6-2.2 3.8-3.8 2.2l-1.7-1.7H7.8L6 17.4c-1.6 1.6-4.1.4-3.8-2.2l.7-4.7A4 4 0 0 1 7 7Z"/><path d="M7.5 10v5M5 12.5h5m5.5-1.5h.1m2.4 3h.1"/>',
  spark: '<path d="M12 2c.6 6.5 3.5 9.4 10 10-6.5.6-9.4 3.5-10 10C11.4 15.5 8.5 12.6 2 12 8.5 11.4 11.4 8.5 12 2Z"/><path d="M19 3v4m-2-2h4"/>',
  brain: '<path d="M12 5a3 3 0 0 0-5.5-1.5A3.5 3.5 0 0 0 4 9a4 4 0 0 0 0 7 3.5 3.5 0 0 0 5 3.5A3 3 0 0 0 12 18a3 3 0 0 0 3 1.5 3.5 3.5 0 0 0 5-3.5 4 4 0 0 0 0-7 3.5 3.5 0 0 0-2.5-5.5A3 3 0 0 0 12 5Zm0 0v13M6 9c0 2 1 3 3 3m9-3c0 2-1 3-3 3"/>',
  activity: '<path d="M2 12h5l3-7 4 14 3-7h5"/>',
  network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="m11 8-5 7m7-7 5 7M8 18h8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  flame: '<path d="M12 22c-4 0-7-3-7-7 0-4 2-6 4-7-.5 3 1 3 1.5 3C13 8 12 5 12 2c4 3 7 7 7 13a7 7 0 0 1-7 7Z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/>',
  moon: '<path d="M20.8 14.3A9 9 0 0 1 9.7 3.2 9 9 0 1 0 20.8 14.3Z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m9 4 1-2h4l1 2 2 1 2-.2 2 3-1 2v3l1 2-2 3-2-.2-2 1-1 2h-4l-1-2-2-1-2 .2-2-3 1-2v-3l-1-2 2-3 2 .2z"/>',
  chart: '<path d="M4 3v17h17M8 15l4-4 3 2 5-6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  arrow: '<path d="m9 6 6 6-6 6M4 12h11"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-8z"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  trophy: '<path d="M7 4h10v6a5 5 0 0 1-10 0V4Zm0 2H4v2a3 3 0 0 0 3 3m10-5h3v2a3 3 0 0 1-3 3m-5 4v5m-4 0h8"/>',
  star: '<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  install: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/>',
};
export const icon = (name, size = 20) => '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (glyphs[name] || glyphs.book) + '</svg>';

export const bodyFigure = ({ x, y, back, cord } = {}, targets = '') => cord
  ? '<svg class="diagram-svg" viewBox="0 0 260 180" role="img" aria-label="Corte esquemático da medula, face posterior acima"><ellipse cx="130" cy="90" rx="103" ry="70" fill="#daebe4" stroke="#478775"/><path d="M130 76C115 74 93 35 79 47s25 39 26 49c-8 18-35 32-29 44s39 2 54-24c15 26 46 36 54 24s-21-26-29-44c1-10 40-37 26-49s-36 27-51 29Z" fill="#82af9f"/><circle cx="84" cy="51" r="10" fill="#8051d2"/><text x="130" y="169" text-anchor="middle" fill="currentColor">Face anterior</text></svg>'
  : '<svg class="diagram-svg" viewBox="0 0 200 304" ' + (targets ? 'aria-label="Mapa interativo de pontos anatômicos"' : 'role="img" aria-label="Figura humana esquemática em vista ' + (back ? 'posterior' : 'anterior') + '"') + '><path d="M100 13a25 25 0 0 0-25 25c0 13 9 23 16 26v8l-24 4c-11 3-16 10-20 22L27 139l-14 10-2 14 11 8 11-13 11-4 22-39 6 28-4 26 5 55-8 49-9 9 5 9h27l6-17 4-52 2-35 2 35 4 52 6 17h27l5-9-9-9-8-49 5-55-4-26 6-28 22 39 11 4 11 13 11-8-2-14-14-10-20-41c-4-12-9-19-20-22l-24-4v-8c7-3 16-13 16-26a25 25 0 0 0-25-25Z" fill="#d1ebe3" stroke="#609f8f" stroke-width="2"/>' + (back ? '<path d="M100 75v69m-21 9 21 11 21-11" fill="none" stroke="#609f8f" stroke-dasharray="3 4"/>' : '<path d="M84 82q16 7 32 0m-16 16v23" fill="none" stroke="#609f8f"/><circle cx="100" cy="116" r="2" fill="#609f8f"/>') + (x === undefined ? '' : '<circle cx="' + x + '" cy="' + y + '" r="10" fill="#7c45d5" stroke="white" stroke-width="2"/>') + targets + '</svg>';

export const bar = (value, label = 'Progresso') => '<div class="bar" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + value + '"><span style="--value:' + value + '%"></span></div>';
export const button = (label, action, value = '', css = 'button', glyph = '') => '<button type="button" class="' + css + '" data-action="' + action + '" data-value="' + esc(value) + '">' + (glyph ? icon(glyph, 17) : '') + esc(label) + '</button>';
export const link = (label, path, css = 'button', glyph = '') => '<a class="' + css + '" href="#' + path + '">' + (glyph ? icon(glyph, 17) : '') + esc(label) + '</a>';
export const heading = (title, summary = '', eyebrow = '') => '<div class="page-heading">' + (eyebrow ? '<p class="eyebrow">' + esc(eyebrow) + '</p>' : '') + '<h1>' + esc(title) + '</h1>' + (summary ? '<p class="muted">' + esc(summary) + '</p>' : '') + '</div>';
export const empty = (title, copy, action = '') => '<section class="panel empty">' + icon('layers', 28) + '<h2>' + esc(title) + '</h2><p class="muted">' + esc(copy) + '</p>' + action + '</section>';
