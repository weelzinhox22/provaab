import { icon, bodyFigure, link, esc } from './ui.js';

export function lessonDiagram(id, step, terms) {
  if (id === 1 || id === 2) {
    const node = step % terms.length;
    const y = [105, 90, 73, 114, 90, 108, 68, 49, 37, 22];
    const coordinates = terms.map((_, index) => [19 + index * 31.2, y[index]]);
    return '<svg class="lesson-visual" viewBox="0 0 320 145" role="img" aria-label="Percurso esquemático. Etapa ativa: ' + esc(terms[node]) + '"><path class="nerve-line" d="' + coordinates.map(([x, cy], idx) => (idx ? 'L' : 'M') + x + ' ' + cy).join(' ') + '"/>' +
      coordinates.map(([x, cy], index) => '<circle class="' + (node === index ? 'current-node' : 'diagram-node') + '" cx="' + x + '" cy="' + cy + '" r="' + (node === index ? 7 : 4) + '"/>').join('') +
      '<path class="nerve-line" d="M127 122c0 13 39 13 39 0M127 122V57c0-13 39-13 39 0v65" opacity=".45" /><text x="14" y="136">Periferia</text><text x="220" y="136">Centros superiores</text></svg>';
  }
  if (id === 9) {
    return '<svg class="lesson-visual sarcomere" viewBox="0 0 320 150" role="img" aria-label="Os discos Z se aproximam durante o encurtamento; o comprimento dos filamentos permanece constante">' +
      '<path class="thick" d="M98 67h124M98 87h124"/><g class="slide-left"><path class="thin" d="M38 40v74m0-60h105M38 77h105m-105 23h105"/><text x="31" y="35">Z</text></g><g class="slide-right"><path class="thin" d="M282 40v74m0-60H177m105 23H177m105 23H177"/><text x="277" y="35">Z</text></g><text x="111" y="132">Zona de sobreposição</text></svg>';
  }
  if (id === 8) return '<div class="body-pair"><figure>' + bodyFigure() + '<figcaption>Anterior</figcaption></figure><figure>' + bodyFigure({ back: true }) + '<figcaption>Posterior</figcaption></figure></div>' + link('Explorar pontos no mapa', 'jogo/4', 'button secondary');
  if (id === 3 || id === 4) {
    const inhibit = step % 2 === 0;
    return '<div class="loop-diagram"><span>' + icon('brain') + ' ' + (id === 3 ? 'PAG e RVM' : 'Aferência tátil') + '</span><span class="' + (inhibit ? 'inhibit' : 'facilitate') + '">' + icon(inhibit ? 'check' : 'bolt') + ' ' + (inhibit ? 'Predomínio inibitório' : 'Maior facilitação') + '</span><span>' + icon('activity') + ' Corno posterior</span></div>' + link('Comparar no simulador', 'jogo/' + (id === 3 ? '21' : '2'), 'button secondary');
  }
  return '';
}
