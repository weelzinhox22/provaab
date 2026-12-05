import { areas, modules } from './data/curriculum.js';
import { cases, caseStages, integratedPrompts } from './data/cases.js';
import { notes } from './data/notes.js';
import { passagesForModule } from './data/apostila.js';
import { markdown, inlineMarkdown } from './markdown.js';
import { dayStamp, landmarks, painPath, questions, streak, rubric } from './data/study.js';
import { state, mainStats, weakModules, mastery, errors, dueCards, deck, pendingReviews, moduleById, questionById, storageAvailable } from './session.js';
import { esc, icon, bar, button, link, heading, empty, bodyFigure } from './ui.js';
import { lessonDiagram } from './diagrams.js';

export const menu = [
  ['inicio', 'Visão geral', 'home'], ['apostila', 'Apostila da prova', 'book'], ['modulos', 'Módulos', 'layers'], ['casos', 'Casos clínicos', 'heart'], ['simulados', 'Simulados', 'file'],
  ['flashcards', 'Flashcards', 'cards'], ['revisao', 'Revisão', 'clock'], ['arcade', 'Physio Arcade', 'game'], ['mapa', 'Conexões', 'network'], ['tutor', 'Tutor IA', 'spark'],
];

const labels = { choice: 'Múltipla escolha', definition: 'Múltipla escolha', vf: 'Verdadeiro ou falso', gap: 'Lacunas', written: 'Discursiva', case: 'Caso integrado', image: 'Imagem e anatomia', order: 'Ordenação', match: 'Associação' };
const xpLine = (xp, level) => '<div class="xp-line"><span>Nível ' + level + '</span><span>' + (xp % 120) + ' / 120 XP</span></div>' + bar(Math.floor((xp % 120) / 120 * 100), 'Experiência até o próximo nível');
const moduleCard = module => {
  const area = areas.find(item => item.id === module.area);
  return '<a class="panel module-card ' + area.color + '" href="#modulo/' + module.id + '"><span class="tile">' + icon(area.icon) + '</span><span class="module-meta">' + esc(area.name) + '</span><h3>' + esc(module.title) + '</h3><p>' + esc(module.subtitle) + '</p><div class="module-foot">' + bar(mastery(module.id), 'Domínio') + '<span>' + mastery(module.id) + '%</span></div></a>';
};

export function shell(content, current) {
  const { level } = mainStats();
  const selected = current === 'modulo' ? 'modulos' : current === 'caso' ? 'casos' : current === 'jogo' ? 'arcade' : current;
  const navLink = ([path, label, glyph]) => '<a href="#' + path + '" ' + (selected === path ? 'aria-current="page"' : '') + '>' + icon(glyph) + '<span>' + label + '</span></a>';
  const brand = '<a class="brand" href="#inicio"><img src="/icons/abs.svg" alt="" width="39" height="39"><span><strong>Estudo Prova ABS</strong><small>Fisioterapia &amp; SUS</small></span></a>';
  const dark = state.theme === 'dark';
  return '<aside class="sidebar">' + brand + '<div class="nav-group"><p>ESTUDAR</p><nav aria-label="Estudar">' + menu.slice(0, 5).map(navLink).join('') + '</nav><p>PRATICAR</p><nav aria-label="Praticar">' + menu.slice(5).map(navLink).join('') + '</nav></div><div class="sidebar-bottom"><div class="level-card"><div class="level-heading"><span class="tile green">' + icon('trophy', 17) + '</span><div><strong>Minha jornada</strong><small>' + state.xp + ' XP acumulados</small></div></div>' + xpLine(state.xp, level) + '</div>' + navLink(['ajustes', 'Configurações', 'settings']) + '</div></aside>' +
    '<div class="workspace"><header class="topbar"><div class="top-location"><span class="desktop-label">' + icon(menu.find(item => item[0] === selected)?.[2] || 'settings', 18) + '<span>' + (menu.find(item => item[0] === selected)?.[1] || 'Configurações') + '</span></span><span class="mobile-brand">' + brand + '</span></div><div class="top-actions"><span class="connection ' + (navigator.onLine ? '' : 'offline') + '">' + (navigator.onLine ? 'Online' : 'Offline') + '</span><button type="button" class="icon-button" data-action="theme" aria-label="Ativar modo ' + (dark ? 'claro' : 'escuro') + '" title="Alternar tema">' + icon(dark ? 'sun' : 'moon', 19) + '</button><a class="avatar" href="#ajustes" aria-label="Configurações do estudante">E</a></div></header><main id="main" tabindex="-1">' + content + (!storageAvailable ? '<p role="status" class="notice">O navegador bloqueou o armazenamento local. O progresso desta sessão é temporário.</p>' : '') + '</main></div>' +
    '<nav class="dock" aria-label="Navegação móvel">' + [menu[0], ['apostila', 'Apostila', 'book'], menu[3], menu[4], ['mais', 'Mais', 'more']].map(navLink).join('') + '</nav>';
}

export function home() {
  const stats = mainStats();
  const next = weakModules()[0];
  const levelName = stats.level > 4 ? 'Estudante avançado' : stats.level > 1 ? 'Em evolução' : 'Estudante iniciante';
  const days = state.examDate ? Math.round((Date.parse(state.examDate) - Date.parse(dayStamp())) / 86400000) : null;
  const weekly = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const items = state.attempts.filter(item => dayStamp(item.time) === dayStamp(date));
    return { date: date.toLocaleDateString('pt-BR', { weekday: 'short' }), total: items.length, correct: items.filter(item => item.correct).length };
  });
  const maximum = Math.max(1, ...weekly.map(day => day.total));
  const stat = (name, value, glyph, color, detail) => '<section class="panel stat"><span class="tile ' + color + '">' + icon(glyph, 19) + '</span><div><p>' + name + '</p><strong>' + value + '</strong><small>' + detail + '</small></div></section>';
  return '<div class="dashboard-title"><div>' + heading('Visão geral', 'Acompanhe seu progresso e prepare-se para a prova.', 'MEU ESPAÇO DE ESTUDO') + '</div><a class="date-chip" href="#ajustes">' + icon('calendar', 18) + '<span><strong>' + (days === null ? 'Data da prova' : days === 0 ? 'Prova hoje' : days < 0 ? 'Prova realizada' : 'Faltam ' + days + ' dias') + '</strong><small>' + (days === null ? 'Definir contagem regressiva' : new Date(state.examDate + 'T12:00').toLocaleDateString('pt-BR')) + '</small></span></a></div>' +
    '<div class="hero-grid"><section class="hero"><div class="hero-art" aria-hidden="true"></div><div class="hero-content"><span class="hero-kicker">' + icon('activity', 16) + ' GUIA DE ESTUDOS</span><h2>Conecte a teoria<br>à prática clínica.</h2><p>Revise fisioterapia e SUS com casos, questões e um roteiro de estudo que acompanha seu ritmo.</p>' +
    '<div class="actions">' + link(state.lastReading ? 'Continuar na apostila' : 'Estudar pela apostila', state.lastReading ? 'apostila/' + state.lastReading.chapter + '/' + state.lastReading.unit : 'apostila', 'button mint', 'book') + link('Ver casos', 'casos', 'button glass') + '</div></div></section>' +
    '<section class="panel progress-card"><div class="progress-title"><span class="tile green">' + icon('chart', 19) + '</span><div><h2>Seu progresso</h2><p>Domínio geral dos módulos</p></div></div><div class="ring-row"><div class="ring" style="--fill:' + stats.progress + '%"><strong>' + stats.progress + '%</strong></div><div><strong>' + state.lessons.length + ' de 24 módulos</strong><p>com leitura concluída</p></div></div>' +
    '<div class="progress-bottom"><span>' + levelName + ' · Nível ' + stats.level + '</span><span>' + state.xp + ' XP</span></div>' + bar(Math.floor((state.xp % 120) / 120 * 100), 'Experiência até o próximo nível') + '</section></div>' +
    '<div class="stats-grid">' + stat('Questões', stats.answered, 'file', 'blue', 'respondidas') + stat('Taxa de acertos', stats.accuracy + '%', 'target', 'green', stats.correct + ' corretas') + stat('Tempo de estudo', Math.floor(state.seconds / 60) + ' min', 'clock', 'violet', 'tempo ativo') + stat('Sequência', streak(state.days) + ' dias', 'flame', 'orange', 'de estudo') + '</div>' +
    '<div class="section-head"><div><h2>Trilhas de estudo</h2><p>Explore os 24 módulos por área.</p></div>' + link('Todos os módulos', 'modulos', 'text-link') + '</div>' +
    '<div class="area-grid">' + areas.map(area => {
      const group = modules.filter(item => item.area === area.id);
      const percent = Math.round(group.reduce((sum, item) => sum + mastery(item.id), 0) / group.length);
      return '<a class="panel area-card ' + area.color + '" href="#modulos/' + area.id + '"><span class="tile">' + icon(area.icon, 21) + '</span><h3>' + area.name + '</h3><p>' + group.length + ' módulos <span>' + percent + '%</span></p>' + bar(percent, 'Domínio em ' + area.name) + '</a>';
    }).join('') + '</div>' +
    '<div class="dash-lower"><section class="panel padded"><div class="section-head compact"><h2>Próximo passo</h2><span class="tile orange">' + icon('bolt', 18) + '</span></div><p>Estude <strong>' + next.title + '</strong> e pratique com feedback imediato.</p><div class="actions">' + link('Abrir módulo', 'modulo/' + next.id, 'button primary') + button('Modo intensivo ' + (state.intensive ? 'ativo' : 'inativo'), 'intensive', '', 'button secondary') + '</div></section><section class="panel padded"><h2>Missões de hoje</h2><ul class="simple-list"><li>' + state.attempts.filter(item => dayStamp(item.time) === dayStamp()).length + ' / 5 questões respondidas hoje</li><li>' + pendingReviews().length + ' cartões agendados para revisar</li></ul>' + link('Abrir revisão', 'revisao', 'text-link') + '</section></div>' +
    '<div class="dash-lower"><section class="panel padded activity-log"><h2>Atividade recente</h2>' + (state.history.length ? '<ul class="simple-list">' + state.history.slice(0, 5).map(item => '<li>' + esc(item.name) + '<span>+' + item.xp + ' XP · ' + new Date(item.time).toLocaleDateString('pt-BR') + '</span></li>').join('') + '</ul>' : '<p class="muted">As atividades aparecem aqui conforme você estuda.</p>') + '</section>' +
    '<section class="panel padded"><h2>Últimos sete dias</h2><p class="muted">Questões respondidas e acertos</p><div class="week-chart" role="list">' + weekly.map(day => '<div class="day-chart" role="listitem" aria-label="' + esc(day.date) + ', ' + day.correct + ' acertos em ' + day.total + ' questões"><strong>' + day.total + '</strong><div class="day-track"><span style="--total:' + (day.total / maximum * 100) + '%;--correct:' + (day.total ? day.correct / day.total * 100 : 0) + '%"></span></div><span>' + esc(day.date) + '</span></div>').join('') + '</div></section></div>';
}

export function library(area, search = '') {
  return heading('Módulos', 'Estude por área ou busque um conceito no material.', 'BIBLIOTECA') +
    '<form data-form="search" class="search"><label class="sr-only" for="search">Buscar nos módulos</label>' + icon('search') + '<input id="search" name="query" type="search" placeholder="Buscar módulos ou conceitos" value="' + esc(search) + '"><button class="button primary">Buscar</button></form>' +
    '<div class="actions pills">' + [['', 'Todos'], ...areas.map(item => [item.id, item.name])].map(([id, name]) => link(name, 'modulos' + (id ? '/' + id : ''), 'pill' + ((area || '') === id ? ' selected' : ''))).join('') + '</div>' +
    '<div class="study-grid" id="library-results">' + libraryResults(area, search) + '</div>';
}

export function libraryResults(area, search = '') {
  const normalize = str => str.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const matches = modules.filter(module => (!area || area === module.area) && normalize(module.title + ' ' + module.subtitle + ' ' + module.facts.map(fact => fact.term + ' ' + fact.description).join(' ')).includes(normalize(search.trim())));
  return matches.length ? matches.map(moduleCard).join('') : empty('Nenhum módulo encontrado', 'Tente buscar um termo mais curto ou explore outra área.');
}

const displayModes = ['Explicação simples', 'Explicação universitária', 'Revisão rápida', 'Prática clínica', 'Estudo aprofundado'];
const lessonGames = { 1: 1, 2: 16, 3: 21, 4: 2, 5: 3, 6: 3, 7: 5, 8: 4, 9: 16, 10: 10, 11: 9, 12: 8, 13: 18, 14: 7, 15: 12, 16: 11, 17: 13, 18: 13, 19: 6, 20: 6, 21: 20, 22: 18, 23: 18, 24: 13 };
export function lesson(module, mode, visualIndex) {
  const area = areas.find(item => item.id === module.area);
  const facts = mode === 0 ? module.facts.slice(0, 5) : mode === 2 ? module.facts.slice(0, 7) : module.facts;
  const pathway = module.id === 1 || module.id === 2 ? painPath : module.facts.slice(0, 6).map(fact => fact.term);
  const current = pathway[visualIndex % pathway.length];
  const related = cases.filter(item => item.modules.includes(module.id));
  const [depth, mistake] = notes[module.id - 1];
  const passages = passagesForModule(module.id);
  return '<div class="breadcrumbs">' + link('Módulos', 'modulos', 'text-link') + ' / ' + area.name + '</div>' + heading(module.title, module.subtitle, 'MÓDULO ' + String(module.id).padStart(2, '0')) +
    (passages.length ? '<section class="panel padded"><h2>Leitura completa na apostila</h2><div class="flow">' + passages.map(unit => link((/^\d+\.\d+$/.test(unit.id) ? unit.id + ' ' : '') + unit.title, 'apostila/' + unit.chapter.id + '/' + unit.id, 'pill')).join('') + '</div>' +
    (mode === 4 ? '<div class="rich-text apostila-text">' + passages.map(unit => '<details><summary>' + esc(unit.title) + '</summary>' + markdown(unit.text) + '</details>').join('') + '</div>' : '') + '</section>' : '') +
    '<div class="actions pills">' + displayModes.map((name, index) => button(name, 'lesson-mode', index, 'pill' + (mode === index ? ' selected' : ''))).join('') + '</div>' +
    '<div class="reading-grid"><section class="panel padded"><h2>' + (mode === 3 ? 'Aplicação na fisioterapia' : mode === 2 ? 'Resumo para revisão' : 'Conceitos e fundamentos') + '</h2><p class="lead">' + esc(mode === 3 ? module.application : module.intro) + '</p>' +
    (mode === 3 ? '<p>' + esc(module.intro) + '</p>' : '') + ([1, 4].includes(mode) ? '<p>' + esc(depth) + '</p>' : '') + '<div class="fact-list">' + facts.map(fact => '<details' + (mode === 2 ? ' open' : '') + '><summary>' + esc(fact.term) + '</summary><p>' + esc(fact.description) + '</p></details>').join('') + '</div></section>' +
    '<aside class="panel padded lesson-aside"><h2>Pratique o conteúdo</h2>' + link('Flashcards do módulo', 'flashcards/' + module.id, 'button secondary', 'cards') + link('Minigame relacionado', 'jogo/' + lessonGames[module.id], 'button secondary', 'game') + link('Pergunte ao Tutor', 'tutor/' + module.id, 'button secondary', 'spark') + button('Avaliação do módulo', 'lesson-exam', module.id, 'button primary', 'file') + button(state.lessons.includes(module.id) ? 'Leitura concluída' : 'Concluir leitura', 'complete-lesson', module.id, 'button secondary', 'check') + '</aside></div>' +
    '<div class="reading-grid"><section class="panel padded"><h2>' + ([1, 2].includes(module.id) ? 'Percurso nociceptivo' : 'Explore os conceitos') + '</h2>' +
    lessonDiagram(module.id, visualIndex, pathway) +
    '<div class="flow">' + pathway.map((term, index) => button(term, 'visual', index, 'pill' + (term === current ? ' selected' : ''))).join('') + '</div><p><strong>' + esc(current) + '</strong></p><p class="muted">' + esc(module.facts.find(fact => fact.term === current)?.description || moduleById.get(2).facts.find(fact => fact.term === current)?.description || 'Identifique este ponto dentro do percurso e compare a etapa anterior e a seguinte.') + '</p>' + button('Percorrer próxima etapa', 'visual', (visualIndex + 1) % pathway.length, 'button secondary') + '</section>' +
    '<section class="panel padded"><h2>Se a professora perguntar...</h2><p><strong>' + esc(module.oral.prompt) + '</strong></p><details><summary>Ver resposta modelo</summary><p>' + esc(module.oral.model) + '</p></details><p class="muted">' + esc(module.application) + '</p></section></div>' +
    '<section class="panel padded"><h2>Tabela de revisão</h2><div class="table-wrap"><table><thead><tr><th>Conceito</th><th>O que lembrar</th></tr></thead><tbody>' + (mode === 4 ? module.facts : module.facts.slice(0, 6)).map(fact => '<tr><th scope="row">' + esc(fact.term) + '</th><td>' + esc(fact.description) + '</td></tr>').join('') + '</tbody></table></div></section>' +
    '<div class="reading-grid"><section class="panel padded"><h2>Aplicação e casos</h2><p>' + esc(module.application) + '</p><h3>Erro comum</h3><p>' + esc(mistake) + '</p><div class="flow">' + related.slice(0, 4).map(item => link(item.title, 'caso/' + item.id, 'pill')).join('') + '</div></section><section class="panel padded"><h2>Referências do módulo</h2><ul class="source-list">' + module.refs.map(([title, url]) => '<li><a href="' + url + '" target="_blank" rel="noopener noreferrer">' + esc(title) + '</a></li>').join('') + '</ul></section></div>';
}

export function caseList() {
  return heading('Casos clínicos', 'Investigue as pistas por etapa, tome decisões e compare seu raciocínio. As vinhetas são fictícias.', 'CENTRAL DE CASOS') +
    '<div class="study-grid">' + cases.map(item => '<a class="panel module-card pink" href="#caso/' + item.id + '"><span class="tile">' + icon(item.id === 25 ? 'trophy' : 'heart') + '</span><span class="module-meta">' + (state.completedCases.includes(item.id) ? 'Concluído' : item.id === 1 ? 'CASO INTEGRADO' : item.id === 25 ? 'DESAFIO FINAL' : 'CASO ' + String(item.id).padStart(2, '0')) + '</span><h3>' + esc(item.title) + '</h3><p>' + esc(item.intro) + '</p><span class="text-link">Investigar caso</span></a>').join('') + '</div>';
}

export function caseView(item, attempt) {
  const [stage, key] = caseStages[attempt.step];
  const correct = attempt.answer === item.correct;
  if (attempt.remediate) return '<div class="breadcrumbs">' + link('Casos clínicos', 'casos', 'text-link') + '</div>' + heading(item.title, 'Reavaliação da hipótese') +
    '<section class="panel padded focus-panel"><h2>Compare a hipótese com os achados</h2><p>' + esc(item.exam) + '</p><p>' + esc(item.tests) + '</p><div class="notice">' + esc(item.explanation) + '</div><div class="actions">' + button('Voltar à tomada de decisão', 'case-reassess', '', 'button primary') + '</div></section>';
  return '<div class="breadcrumbs">' + link('Casos clínicos', 'casos', 'text-link') + ' / Caso ' + item.id + '</div>' + heading(item.title, 'Vinheta fictícia · ' + item.modules.length + ' módulos relacionados') +
    '<section class="panel padded focus-panel"><div class="section-head compact"><h2>' + stage + '</h2><span class="count">' + (attempt.step + 1) + ' / ' + caseStages.length + '</span></div>' + bar(Math.round((attempt.step + 1) / caseStages.length * 100), 'Etapas do caso') +
    '<p class="lead">' + esc(item[key]) + '</p>' +
    (key === 'prompt' ? '<div class="options">' + item.options.map((option, index) => button(option, 'case-answer', index, 'option' + (option === attempt.answer ? ' chosen' : ''))).join('') + '</div>' +
      (attempt.answer ? '<div class="notice ' + (correct ? 'success' : 'warning') + '" role="status"><strong>' + (correct ? 'Decisão adequada' : 'Revise a hipótese antes de avançar') + '</strong><p>' + esc(item.explanation) + '</p>' + (!correct ? '<details><summary>Reexaminar os resultados</summary><p>' + esc(item.tests) + '</p></details>' : '') + '</div>' : '') : '') +
    (key === 'plan' && !correct ? '<div class="notice">Após revisar os achados, compare seu plano com a síntese proposta.</div>' : '') +
    (key === 'explanation' ? '<h3>Módulos conectados</h3><div class="flow">' + item.modules.map(id => link(moduleById.get(id).title, 'modulo/' + id, 'pill')).join('') + '</div>' : '') +
    '<div class="actions spaced">' + (attempt.step ? button('Voltar etapa', 'case-step', -1, 'button secondary') : '') + (attempt.step < caseStages.length - 1 ? (key !== 'prompt' || correct ? button('Próxima etapa', 'case-step', 1, 'button primary') : attempt.answer ? button('Reavaliar achados', 'case-reassess', '', 'button primary') : '') : button('Concluir caso', 'case-finish', item.id, 'button primary', 'check')) + '</div></section>' +
    (attempt.step === caseStages.length - 1 && [1, 25].includes(item.id) ? '<section class="panel padded"><h2>Roteiro da avaliação oral integrada</h2>' + integratedPrompts.map(([topic, prompt, model]) => '<details><summary>' + esc(topic) + '</summary><p><strong>' + esc(prompt) + '</strong></p><p>' + esc(model) + '</p></details>').join('') + '</section>' : '');
}

function makeClock(deadline) {
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  return Math.floor(seconds / 60).toString().padStart(2, '0') + ':' + (seconds % 60).toString().padStart(2, '0');
}
export { makeClock };

export function examSetup(config, error) {
  return heading('Simulados', questions.length + ' questões disponíveis. Combine temas ou faça uma prova integrada.', 'PRÁTICA') +
    '<form class="panel padded exam-form" data-form="exam"><div class="reading-grid"><fieldset><legend>Configuração</legend><label>Modo<select name="mode"><option value="train">Treinamento com correção</option><option value="real">Prova real</option></select></label><label>Quantidade<select name="size">' + [5, 10, 15, 20, 30, 50].map(size => '<option ' + (size === 10 ? 'selected' : '') + '>' + size + '</option>').join('') + '</select></label><label>Duração<select name="duration"><option value="0">Sem limite</option>' + [5, 10, 15, 30, 60, 120].map(minutes => '<option value="' + minutes + '">' + minutes + ' minutos</option>').join('') + '</select></label><label>Dificuldade<select name="difficulty"><option value="all">Todas</option><option value="0">Fundamentos</option><option value="1">Compreensão</option><option value="2">Aplicação e análise</option></select></label></fieldset>' +
    '<fieldset><legend>Tipos de questão</legend><p class="muted">Deixe em branco para incluir todos.</p>' + Object.entries(labels).filter(([kind]) => kind !== 'definition').map(([kind, name]) => '<label class="check-label"><input name="kind" type="checkbox" value="' + kind + '">' + name + '</label>').join('') + '</fieldset></div>' +
    '<fieldset><legend>Assuntos</legend><p class="muted">Sem seleção, o simulado integra todos os módulos.</p><div class="checkbox-grid">' + modules.map(module => '<label class="check-label"><input type="checkbox" name="module" value="' + module.id + '"' + (config === module.id ? ' checked' : '') + '>' + esc(module.title) + '</label>').join('') + '</div></fieldset><p id="exam-error" class="form-error" role="status">' + esc(error || '') + '</p><button class="button primary">Iniciar simulado</button></form>';
}

export function examView(exam) {
  const question = questionById.get(exam.ids[exam.index]);
  const answer = exam.answers[question.id];
  const entries = exam.options[question.id] || [];
  const done = exam.mode === 'train' && Object.hasOwn(exam.checked, question.id);
  const answered = Object.values(exam.answers).filter(item => item.trim()).length;
  const shortForm = question.type === 'written' || question.type === 'gap';
  const order = (answer || '').split(' → ').filter(Boolean);
  const choice = entries.map((option, index) => '<button class="option' + (option === answer ? ' chosen' : '') + (done && option === question.correct ? ' correct' : '') + '" type="button" data-action="exam-option" data-value="' + index + '" aria-pressed="' + (option === answer) + '"' + (done ? ' disabled' : '') + '>' + esc(option) + '</button>').join('');
  const orderForm = '<div class="options order-options">' + entries.map((option, index) => '<button class="option" type="button" data-action="exam-order" data-value="' + index + '"' + (order.includes(option) || done ? ' disabled' : '') + '>' + esc(option) + '</button>').join('') + '</div><ol class="tag-list">' + order.map(item => '<li>' + esc(item) + '</li>').join('') + '</ol>' + (done ? '' : button('Limpar ordem', 'exam-clear', '', 'button secondary'));
  const match = question.pairs ? question.pairs.map(([term], index) => '<label>' + esc(term) + '<select data-match="' + index + '"' + (done ? ' disabled' : '') + '><option value="">Selecione</option>' + entries.map(item => '<option ' + (item === (answer || '').split(' → ')[index] ? 'selected' : '') + '>' + esc(item) + '</option>').join('') + '</select></label>').join('') : '';
  return heading(exam.mode === 'real' ? 'Prova real' : 'Treinamento', answered + ' de ' + exam.ids.length + ' respondidas', 'SIMULADO') +
    '<section class="panel padded focus-panel"><div class="section-head compact"><div class="flow"><span class="pill selected">' + labels[question.type] + '</span><span class="count">Questão ' + (exam.index + 1) + ' / ' + exam.ids.length + '</span></div>' +
    (exam.deadline ? '<output id="exam-clock" class="timer" aria-label="Tempo restante">' + makeClock(exam.deadline) + '</output>' : '') + '</div>' + bar(Math.round(answered / exam.ids.length * 100)) +
    '<h2 class="question">' + esc(question.prompt) + '</h2>' + (question.diagram ? bodyFigure(question.diagram) : '') +
    (shortForm ? '<label>Sua resposta<textarea data-input="answer" rows="' + (question.type === 'written' ? 5 : 2) + '" maxlength="2000"' + (done ? ' disabled' : '') + '>' + esc(answer || '') + '</textarea></label>' : question.type === 'order' ? orderForm : question.type === 'match' ? match : '<div class="options">' + choice + '</div>') +
    (done ? '<div class="notice ' + (exam.checked[question.id] ? 'success' : 'warning') + '" role="status"><strong>' + (exam.checked[question.id] ? 'Resposta correta' : 'Revise o conceito') + '</strong><p>' + esc(question.explanation) + '</p>' + (question.type === 'written' ? '<p>Rubrica aproximada. Compare o sentido da sua resposta com o modelo.</p>' : '') + (question.options && !['vf', 'image', 'order', 'case'].includes(question.type) ? '<details><summary>Comentar alternativas</summary><ul>' + entries.map(option => '<li>' + esc(option) + ' — ' + (option === question.correct ? 'corresponde ao conceito pedido.' : 'não corresponde ao conceito pedido nesta questão.') + '</li>').join('') + '</ul></details>' : '') + (!exam.checked[question.id] ? button('Questão semelhante', 'similar', question.id, 'button secondary') : '') + '</div>' : '') +
    '<div class="actions spaced">' + (exam.index ? button('Anterior', 'exam-step', -1, 'button secondary') : '') +
    (exam.mode === 'train' ? (!done ? button('Corrigir resposta', 'exam-check', '', 'button primary') : '') + link('Consultar teoria', 'modulo/' + question.module, 'button secondary') + (!done ? button('Ver dica', 'exam-hint', '', 'button secondary') : '') : button(exam.flagged.includes(question.id) ? 'Remover marcação' : 'Marcar para revisar', 'exam-flag', '', 'button secondary', 'star')) +
    (exam.index < exam.ids.length - 1 ? button('Próxima', 'exam-step', 1, 'button secondary') : '') + button('Finalizar simulado', 'exam-confirm', '', 'button primary') + '</div><div id="exam-feedback" class="muted" role="status"></div>' +
    '<nav class="question-nav" aria-label="Questões do simulado">' + exam.ids.map((id, index) => '<button type="button" class="number' + (exam.answers[id] ? ' answered' : '') + (exam.flagged.includes(id) ? ' flagged' : '') + '" data-action="exam-jump" data-value="' + index + '" aria-label="Questão ' + (index + 1) + (exam.flagged.includes(id) ? ', marcada' : '') + '"' + (index === exam.index ? ' aria-current="step"' : '') + '>' + (index + 1) + '</button>').join('') + '</nav></section>';
}

export function result(exam) {
  const rows = exam.results;
  const score = rows.filter(item => item.correct).length / rows.length * 10;
  const topics = [...new Set(rows.map(row => questionById.get(row.id).module))].map(id => {
    const group = rows.filter(row => questionById.get(row.id).module === id);
    return [moduleById.get(id).title, Math.round(group.filter(row => row.correct).length / group.length * 100)];
  }).sort((a, b) => a[1] - b[1]);
  return heading('Resultado do simulado', 'Veja sua correção comentada e o desempenho por assunto.') +
    '<div class="reading-grid"><section class="panel padded"><p class="eyebrow">NOTA</p><h2 class="score">' + score.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' <small>/ 10</small></h2><p>' + rows.filter(item => item.correct).length + ' de ' + rows.length + ' corretas</p><div class="actions">' + (score < 10 ? button('Refazer erros', 'exam-retry', '', 'button primary') : '') + button('Novo simulado', 'exam-new', '', 'button secondary') + '</div></section><section class="panel padded"><h2>Desempenho por assunto</h2>' +
    topics.map(([name, value]) => '<div class="topic"><span>' + esc(name) + '</span><strong>' + value + '%</strong></div>' + bar(value, name)).join('') + '</section></div>' +
    '<section class="panel padded"><h2>Correção comentada</h2>' + rows.map(row => {
      const q = questionById.get(row.id);
      return '<details><summary>' + (row.correct ? '✓ ' : '○ ') + esc(q.prompt) + '</summary><p><strong>Sua resposta</strong> ' + esc(row.answer || 'Em branco') + '</p><p><strong>Resposta esperada</strong> ' + esc(q.correct) + '</p><p>' + esc(q.explanation) + '</p><p class="muted">' + row.seconds + ' s nesta questão' + (q.type === 'written' ? ' · Correção aproximada por conceitos' : '') + '</p></details>';
    }).join('') + '</section>';
}

export function cards(module, cardId, flipped, view, edit) {
  const all = deck().filter(card => !module || card.module === module);
  const due = new Set(dueCards().map(card => card.id));
  const queue = view === 'favorites' ? all.filter(card => state.favorite.includes(card.id)) : view === 'custom' ? all.filter(card => card.id.startsWith('custom-')) : all.filter(card => due.has(card.id)).sort((left, right) => {
    const byTime = Number(!state.reviews[left.id]) - Number(!state.reviews[right.id]);
    return byTime || (state.reviews[left.id]?.due || 0) - (state.reviews[right.id]?.due || 0);
  });
  const active = queue.find(card => card.id === cardId) || queue[0];
  return heading('Flashcards', (module ? moduleById.get(module)?.title + ' · ' : '') + queue.length + ' cartões nesta fila', 'REPETIÇÃO ESPAÇADA') +
    '<div class="actions pills">' + ['due', 'favorites', 'custom'].map((key, index) => button(['Para revisar', 'Favoritos', 'Meus cartões'][index], 'card-view', key, 'pill' + (view === key ? ' selected' : ''))).join('') + button('Criar cartão', 'card-edit', 'new', 'button secondary') + (module ? link('Todos os módulos', 'flashcards', 'pill') : '') + '</div>' +
    (edit ? '<form class="panel padded" data-form="card"><h2>' + (edit === 'new' ? 'Novo flashcard' : 'Editar flashcard') + '</h2><label>Frente<input name="front" maxlength="220" required value="' + esc(all.find(card => card.id === edit)?.front || '') + '"></label><label>Verso<textarea name="back" rows="4" maxlength="1000" required>' + esc(all.find(card => card.id === edit)?.back || '') + '</textarea></label><label>Módulo<select name="module">' + modules.map(item => '<option value="' + item.id + '"' + ((all.find(card => card.id === edit)?.module || module) === item.id ? ' selected' : '') + '>' + esc(item.title) + '</option>').join('') + '</select></label><div class="actions"><button class="button primary">Salvar cartão</button>' + button('Cancelar', 'card-edit', '', 'button secondary') + '</div></form>' : '') +
    (active ? '<section class="panel padded focus-panel"><div class="section-head compact"><span class="eyebrow">' + esc(moduleById.get(active.module)?.title) + '</span>' + button(state.favorite.includes(active.id) ? 'Remover favorito' : 'Favoritar', 'card-favorite', active.id, 'button secondary', 'star') + '</div>' +
    '<button class="flash-face' + (flipped ? ' flipped' : '') + '" type="button" data-action="card-flip" data-value="' + active.id + '" aria-pressed="' + flipped + '"><span>' + esc(flipped ? active.back : active.front) + '</span><small>' + (flipped ? 'Toque para ver a frente' : 'Toque para revelar a resposta') + '</small></button><div class="actions spaced">' +
    (flipped ? ['Errei', 'Difícil', 'Acertei', 'Fácil'].map((label, grade) => button(label, 'card-grade', active.id + ':' + grade, grade > 1 ? 'button primary' : 'button secondary')).join('') : '') +
    button('Pular cartão', 'card-next', queue[(queue.indexOf(active) + 1) % queue.length].id, 'button secondary') + (active.id.startsWith('custom-') ? button('Editar', 'card-edit', active.id, 'button secondary') : '') + '</div></section>' : empty('Fila vazia', 'Você pode favoritar, criar ou aguardar a próxima revisão agendada.'));
}

const linksMap = [[21, 7, 8, 22, 14, 19, 17, 18, 20], [1, 2, 3, 4, 5, 6], [9, 10, 11, 12, 13, 23], [15, 16, 17, 19, 24]];
const connectionModels = [
  [1, 5, 'Mediadores inflamatórios podem reduzir o limiar de nociceptores. Isso ajuda a explicar hipersensibilidade local após uma lesão.'],
  [21, 8, 'Compare uma distribuição distal simétrica com um padrão segmentar e integre força, sensibilidade e reflexos.'],
  [22, 14, 'Descreva estrutura residual, funções, transferências, participação e barreiras antes de formular objetivos.'],
  [15, 19, 'Equidade orienta ajustes nos fluxos para que barreiras de transporte e acesso não impeçam a continuidade.'],
  [12, 13, 'Na descida, extensores podem alongar sob tensão. Observe a qualidade da tarefa e use medida padronizada para comparar.'],
];
export function maps(index, revealed) {
  const [from, to, model] = connectionModels[index % connectionModels.length];
  return heading('Conexões', 'Navegue entre os módulos e explique como os conceitos aparecem no mesmo caso.', 'MAPAS MENTAIS') +
    '<div class="study-grid map-grid">' + linksMap.map((line, idx) => '<section class="panel padded"><h2>' + ['Pé diabético e território', 'Construção da dor', 'Movimento e função', 'Organização do cuidado'][idx] + '</h2><div class="flow">' + line.map(id => link(moduleById.get(id).title, 'modulo/' + id, 'pill')).join('') + '</div></section>').join('') + '</div>' +
    '<section class="panel padded"><h2>Conecte os assuntos</h2><p><strong>' + moduleById.get(from).title + '</strong> e <strong>' + moduleById.get(to).title + '</strong></p><label>Sua conexão clínica<textarea id="connection-text" rows="4" maxlength="1800"></textarea></label>' +
    '<div class="actions">' + button('Comparar com o modelo', 'connection-show', '', 'button primary') + button('Outra conexão', 'connection-next', '', 'button secondary') + '</div>' + (revealed ? '<div class="notice">' + esc(model) + '</div>' : '') + '</section>';
}

export function review(tab, duration) {
  const incorrect = errors();
  const ranked = weakModules().slice(0, duration ? ({ 15: 2, 30: 4, 60: 8, 120: 16 }[duration] || 3) : 3);
  const slow = [...state.attempts].sort((a, b) => b.seconds - a.seconds).find(item => questionById.has(item.id));
  return heading('Revisão', 'Volte aos conceitos de maior dificuldade e prepare sua próxima sessão.', 'REVISÃO ANTES DA PROVA') +
    '<div class="actions pills">' + [['plan', 'Plano de revisão'], ['errors', 'Caderno de erros'], ['oral', 'Se a professora perguntar...'], ['badges', 'Conquistas']].map(([key, label]) => button(label, 'review-tab', key, 'pill' + (key === tab ? ' selected' : ''))).join('') + '</div>' +
    (tab === 'errors' ? (incorrect.length ? incorrect.map(item => {
      const q = questionById.get(item.id);
      return '<section class="panel padded error-card"><h2>' + esc(q.prompt) + '</h2><p><strong>Sua resposta</strong> ' + esc(item.answer || 'Em branco') + '</p><p><strong>Gabarito</strong> ' + esc(q.correct) + '</p><p>' + esc(q.explanation) + '</p><div class="actions">' + link('Revisar teoria', 'modulo/' + q.module, 'button secondary') + button('Questão semelhante', 'similar', q.id, 'button secondary') + '</div><label>Anotação pessoal<textarea data-note="' + esc(q.id) + '" rows="2" maxlength="2000">' + esc(state.notes[q.id] || '') + '</textarea></label></section>';
    }).join('') : empty('Caderno sem erros pendentes', 'As respostas incorretas aparecem ao corrigir questões.', link('Fazer simulado', 'simulados', 'button primary'))) :
      tab === 'oral' ? '<section class="panel padded"><h2>Se a professora perguntar...</h2>' + modules.map(item => '<details><summary>' + esc(item.oral.prompt) + '</summary><p>' + esc(item.oral.model) + '</p>' + link('Treinar resposta oral', 'tutor/' + item.id, 'text-link') + '</details>').join('') + '</section>' :
      tab === 'badges' ? '<div class="study-grid">' + [
        ['Primeiro passo', 'Concluir uma leitura', state.lessons.length > 0],
        ['Mestre da Nocicepção', 'Dominar 80% do módulo 1', mastery(1) >= 80],
        ['Guardião do SUS', 'Dominar 80% dos princípios do SUS', mastery(15) >= 80],
        ['Especialista em CIF', 'Dominar 80% do módulo de CIF', mastery(14) >= 80],
        ['Dominador dos Dermátomos', 'Dominar 80% do módulo de raízes', mastery(8) >= 80],
        ['Raciocínio clínico', 'Concluir cinco casos', state.completedCases.length >= 5],
        ['Boss final', 'Concluir o caso integrado final', state.completedCases.includes(25)],
        ['Semana de estudo', 'Estudar sete dias consecutivos', streak(state.days) >= 7],
      ].map(([name, goal, earned]) => '<section class="panel padded"><span class="tile ' + (earned ? 'orange' : 'green') + '">' + icon('trophy') + '</span><h2>' + name + '</h2><p>' + goal + '</p><strong>' + (earned ? 'Conquistada' : 'Em andamento') + '</strong></section>').join('') + '</div>' :
      '<section class="panel padded"><h2>Sessão de revisão</h2><div class="actions pills">' + [15, 30, 60, 120].map(value => button(value + ' min', 'review-duration', value, 'pill' + (value === duration ? ' selected' : ''))).join('') + '</div><p>' + ranked.length + ' módulos sugeridos para esta sessão. ' + pendingReviews().length + ' flashcards com revisão pendente.</p>' +
      (slow ? '<p class="muted">Questão que levou mais tempo: ' + esc(questionById.get(slow.id).prompt) + '</p>' : '') + '<div class="actions">' + button('Treinar tópicos prioritários', 'smart-exam', ranked.map(item => item.id).join(','), 'button primary') + link('Simulado integrado', 'simulados', 'button secondary') + link('Flashcards', 'flashcards', 'button secondary') + '</div></section><div class="study-grid">' + ranked.map(moduleCard).join('') + '</div>');
}

export function tutor(module, tutor) {
  const oral = tutor.mode === 'oral';
  const latest = tutor.feedback;
  return heading('Tutor IA', 'Estude com o Groq ou pratique uma resposta discursiva pela rubrica local.', 'ASSISTENTE DE ESTUDO') +
    '<div class="actions pills">' + button('Conversar com Tutor', 'tutor-mode', 'chat', 'pill' + (!oral ? ' selected' : '')) + button('Modo professora', 'tutor-mode', 'oral', 'pill' + (oral ? ' selected' : '')) + '</div>' +
    '<section class="panel padded"><label>Contexto do módulo<select data-input="tutor-module">' + modules.map(item => '<option value="' + item.id + '"' + (module.id === item.id ? ' selected' : '') + '>' + esc(item.title) + '</option>').join('') + '</select></label>' +
    (oral && !tutor.followup ? '<h2 class="question">' + esc(module.oral.prompt) + '</h2>' + (latest ? '<div class="notice"><strong>Rubrica local aproximada</strong><p>' + rubric(module.oral, latest).map(item => (item.found ? 'Identificado: ' : 'Verifique: ') + item.keyword).join(' · ') + '</p><p><strong>Resposta modelo</strong> ' + esc(module.oral.model) + '</p><p><strong>Para refletir</strong> ' + esc(tutor.localFollowup || '') + '</p></div>' : '') : '') +
    (tutor.messages.length ? '<div class="conversation" role="log" aria-label="Conversa com o tutor">' + tutor.messages.map(item => {
      if (item.role === 'user') return '<article class="bubble user"><strong>Você</strong>' + (item.question ? '<p class="muted">' + esc(item.question) + '</p>' : '') + '<p>' + esc(item.content) + '</p></article>';
      const report = item.report;
      const marks = report?.feedback || [];
      return '<article class="bubble assistant"><strong>Tutor ABS</strong><div class="rich-text">' + markdown(item.content) +
        (marks.length ? '<h3>Avaliação da resposta</h3><ul class="tutor-feedback">' + marks.map(mark => '<li><strong>' + inlineMarkdown(mark.concept) + '</strong> <span class="feedback-tag ' + mark.status + '">' + ({ correto: 'Correto', a_rever: 'A rever', ausente: 'Ausente' })[mark.status] + '</span>' +
          (mark.quote ? '<blockquote>' + esc(mark.quote) + '</blockquote>' : '') + '<p>' + inlineMarkdown(mark.comment) + '</p></li>').join('') + '</ul>' : '') +
        (report?.modelAnswer ? '<h3>Resposta modelo</h3>' + markdown(report.modelAnswer) : '') +
        (!oral && report?.followup ? '<h3>Para aprofundar</h3>' + markdown(report.followup) : '') + '</div></article>';
    }).join('') + '</div>' : '') +
    (oral && tutor.followup ? '<h2 class="question">' + inlineMarkdown(tutor.followup) + '</h2>' : '') +
    '<form data-form="tutor"><label>' + (oral ? 'Sua resposta' : 'Que assunto você quer revisar?') + '<textarea id="tutor-message" name="message" placeholder="' + (oral ? 'Explique em voz alta ou escreva seu raciocínio.' : 'Ex.: como a neuropatia afeta as transferências e a marcha?') + '" required maxlength="3800" rows="4">' + esc(tutor.draft || '') + '</textarea></label>' +
    '<p class="muted">O modo online envia a pergunta e o contexto do módulo ao Groq. Use apenas informações fictícias ou material de estudo.</p><div class="actions">' +
    '<button class="button primary"' + (tutor.loading ? ' disabled' : '') + '>' + (tutor.loading ? 'Consultando o Groq…' : oral ? 'Avaliar com Groq' : 'Perguntar ao Groq') + '</button>' +
    (oral ? (tutor.followup ? button('Voltar à pergunta do módulo', 'tutor-base', '', 'button secondary') : button('Avaliar offline', 'tutor-local', '', 'button secondary')) + button('Ditado', 'tutor-mic', '', 'button secondary', 'mic') + button('Outra pergunta', 'tutor-next', '', 'button secondary') : button('Limpar conversa', 'tutor-clear', '', 'button secondary')) +
    '</div><p id="tutor-error" class="form-error" role="status">' + esc(tutor.error || '') + '</p></form></section>';
}

export function settings(ready, installed) {
  return heading('Configurações', 'Personalize a rotina de estudo e prepare o acesso offline.') +
    '<div class="reading-grid"><form class="panel padded" data-form="settings"><h2>Preferências</h2><label>Data da prova<input type="date" name="date" value="' + esc(state.examDate) + '"></label><label class="check-label"><input type="checkbox" name="intensive"' + (state.intensive ? ' checked' : '') + '>Priorizar tópicos com dificuldade no modo intensivo</label><label class="check-label"><input type="checkbox" name="sound"' + (state.sound ? ' checked' : '') + '>Feedback sonoro</label><div class="actions"><button class="button primary">Salvar preferências</button>' + button('Alternar tema', 'theme', '', 'button secondary', 'moon') + '</div></form>' +
    '<section class="panel padded"><h2>Instalar aplicativo</h2><p>' + (installed ? 'Aplicativo em execução no modo instalado.' : ready ? 'Material offline disponível neste dispositivo.' : 'Abra o aplicativo com conexão para preparar o conteúdo offline.') + '</p>' + button('Instalar PWA', 'install', '', 'button primary', 'install') + '<p class="muted">No iPhone, abra no Safari e escolha Compartilhar, depois Adicionar à Tela de Início. Utilize HTTPS para instalar em outro dispositivo.</p></section></div>';
}

export function more() {
  return heading('Mais opções', 'Acesse as ferramentas de estudo.') + '<div class="study-grid">' + [menu[2], ...menu.slice(5), ['ajustes', 'Configurações', 'settings']].map(([route, label, glyph]) => '<a class="panel module-card green" href="#' + route + '"><span class="tile">' + icon(glyph) + '</span><h3>' + label + '</h3></a>').join('') + '</div>';
}
