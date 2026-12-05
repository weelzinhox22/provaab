import { apostila, chapters, getApostila } from './data/apostila.js';
import { markdown } from './markdown.js';
import { button, esc, heading, icon, link } from './ui.js';

const pdf = '<a href="/PhysioStudy_Apostila_Completa.pdf" class="button secondary" target="_blank" rel="noopener">' + icon('file', 17) + 'Abrir PDF</a>';

export function reading(chapterId, unitId, lastReading, completed) {
  if (!chapterId) {
    const recent = lastReading && getApostila(lastReading.chapter);
    return heading('Apostila da prova', 'Estude os 15 eixos do quadro da professora, pratique os casos e faça o simulado integrador.', 'TRILHA PRINCIPAL') +
      '<div class="actions reading-actions">' + (recent ? link('Continuar leitura', 'apostila/' + recent.id + '/' + lastReading.unit, 'button primary', 'book') : link('Começar a leitura', 'apostila/1', 'button primary', 'book')) + pdf + '</div>' +
      '<div class="study-grid">' + chapters.map(chapter => {
        const read = chapter.units.filter(unit => completed.includes(chapter.id + '/' + unit.id)).length;
        return '<a class="panel module-card green" href="#apostila/' + chapter.id + '"><span class="tile">' + icon('book') + '</span><small class="muted">Capítulo ' + chapter.number + '</small><h3>' + esc(chapter.title) + '</h3><p>' + read + ' de ' + chapter.units.length + ' unidades lidas</p></a>';
      }).join('') + '</div><section class="panel padded"><h2>Casos, simulado e revisão</h2><div class="flow">' +
      apostila.filter(section => !section.number).map(section => link(section.id === 'inicio' ? 'Como usar a apostila' : section.title, 'apostila/' + section.id, 'pill')).join('') + '</div></section>';
  }
  const chapter = getApostila(chapterId);
  if (!chapter) return '';
  const unit = chapter.units.find(item => item.id === unitId) || chapter.units[0];
  const index = chapter.units.indexOf(unit);
  const previous = chapter.units[index - 1];
  const next = chapter.units[index + 1];
  const nextChapter = chapter.number ? chapters.find(item => Number(item.id) === Number(chapter.id) + 1) : null;
  const route = 'apostila/' + chapter.id + '/';
  const current = chapter.id + '/' + unit.id;
  const correction = ['6.5', '1.3'].includes(unit.id) ?
    '<aside class="notice"><h3>Marcha e neuropatia: o que diferencia os padrões?</h3><p>Na ataxia sensitiva, a perda de informação proprioceptiva prejudica a colocação dos pés. O desequilíbrio tende a aumentar no escuro ou sem referência visual. Na marcha escarvante (steppage), a fraqueza dos dorsiflexores dificulta liberar os dedos na fase de balanço. A pessoa pode elevar mais o quadril e o joelho para compensar o pé caído. Os dois mecanismos podem coexistir.</p><p>Compare força de dorsiflexão, sensibilidade vibratória e posicional, reflexos e distribuição dos déficits. Um reflexo diminuído pode refletir alteração do arco reflexo periférico. O padrão de marcha orienta a localização e a escolha de exames conforme a hipótese.</p><p><a class="text-link" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5318488/" target="_blank" rel="noopener noreferrer">Referência sobre padrões de marcha</a></p></aside>' : '';
  return '<div class="breadcrumbs">' + link('Apostila da prova', 'apostila', 'text-link') + '</div>' + heading(chapter.number ? chapter.title : chapter.id === 'inicio' ? 'Como usar a apostila' : chapter.title, '', chapter.number ? 'CAPÍTULO ' + chapter.number : 'APOSTILA DA PROVA') +
    '<div class="reading-grid apostila-grid"><article class="panel padded"><div class="section-head compact"><h2>' + esc(unit.title || 'Questões de prova') + '</h2><span class="count">' + (index + 1) + ' / ' + chapter.units.length + '</span></div>' +
    (chapter.id === 'simulado' && index === 0 ? '<div class="actions">' + button('Fazer o simulado de 20 questões', 'apostila-exam', '', 'button primary', 'file') + '</div>' : '') +
    '<div class="rich-text apostila-text">' + markdown(unit.text) + '</div>' + correction + '<div class="actions spaced">' +
    (previous ? link('Unidade anterior', route + previous.id, 'button secondary') : '') +
    (chapter.number ? button(completed.includes(current) ? 'Unidade lida' : 'Marcar como lida', 'apostila-complete', current, 'button secondary', 'check') : '') +
    (next ? link('Próxima unidade', route + next.id, 'button primary') : nextChapter ? link('Próximo capítulo', 'apostila/' + nextChapter.id, 'button primary') : link('Voltar à apostila', 'apostila', 'button secondary')) +
    '</div></article><aside class="panel padded apostila-index"><h2>Unidades</h2><nav aria-label="Unidades da apostila">' +
    chapter.units.map((item, itemIndex) => '<a href="#' + route + item.id + '"' + (item.id === unit.id ? ' aria-current="page"' : '') + '>' + (completed.includes(chapter.id + '/' + item.id) ? '✓ ' : '') + esc(item.title || 'Questões de prova ' + (itemIndex + 1)) + '</a>').join('') +
    '</nav><div class="actions">' + pdf + (chapter.modules.length ? link('Revisão e exercícios', 'modulo/' + chapter.modules[0], 'button secondary') : '') + '</div></aside></div>';
}
