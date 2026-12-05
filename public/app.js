import { modules } from './data/curriculum.js';
import { cases, caseStages } from './data/cases.js';
import { apostilaQuestions, getApostila } from './data/apostila.js';
import { examPool, schedule, shuffle, tutorContext, rubric } from './data/study.js';
import { state, moduleById, questionById, deck, award, save, record } from './session.js';
import { shell, home, library, libraryResults, lesson, caseList, caseView, examSetup, examView, result, makeClock, cards, review, maps, tutor, settings, more } from './views.js';
import { arcadeGame, arcadeList, newGame, play, gameExists, gameName, gameGraph } from './arcade.js';
import { heading, link } from './ui.js';
import { reading } from './reading.js';

const app = document.querySelector('#app');
const local = {
  lessonMode: 0, step: 0, search: '', cases: {}, cardId: '', cardView: 'due', flipped: false, edit: '',
  reviewTab: 'plan', duration: 15, connection: 0, revealed: false,
  tutor: { mode: 'chat', module: 1, messages: [], loading: false, error: '', feedback: '', draft: '', seq: 0 },
  games: {}, prepared: false, prompt: null, installed: matchMedia('(display-mode: standalone)').matches || navigator.standalone,
};
let path = [];
let questionSince = 0;
let activeSince = Date.now();
let lastActivity = Date.now();
let elapsedToSave = 0;

function render(focus = false) {
  const [page, param, unit] = path;
  const id = Number(param);
  const module = moduleById.get(id);
  const clinic = cases.find(item => item.id === id);
  let content;
  switch (page) {
    case 'inicio': content = home(); break;
    case 'apostila': content = reading(param, unit, state.lastReading, state.readingCompleted); break;
    case 'modulos': content = library(param, local.search); break;
    case 'modulo': content = module && lesson(module, local.lessonMode, local.step); break;
    case 'casos': content = caseList(); break;
    case 'caso': content = clinic && caseView(clinic, local.cases[id] ??= { step: 0 }); break;
    case 'simulados': content = state.exam ? (state.exam.results ? result(state.exam) : examView(state.exam)) : examSetup(module?.id); break;
    case 'flashcards': content = cards(module?.id, local.cardId, local.flipped, local.cardView, local.edit); break;
    case 'revisao': content = review(local.reviewTab, local.duration); break;
    case 'mapa': content = maps(local.connection, local.revealed); break;
    case 'tutor': content = tutor(moduleById.get(local.tutor.module), local.tutor); break;
    case 'arcade': content = arcadeList(); break;
    case 'jogo': content = gameExists(id) && arcadeGame(local.games[id] ??= newGame(id)); break;
    case 'ajustes': content = settings(local.prepared, local.installed); break;
    case 'mais': content = more(); break;
    default: break;
  }
  document.documentElement.dataset.theme = state.theme;
  document.querySelector('meta[name="theme-color"]').content = state.theme === 'dark' ? '#111f20' : '#f2f8f6';
  app.innerHTML = shell(content || heading('Página indisponível') + link('Voltar ao início', 'inicio', 'button primary'), page);
  if (focus) document.querySelector('#main').focus({ preventScroll: true });
}

function announce(text) {
  document.querySelector('#announce').textContent = text;
}

function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const stars = document.createElement('div');
  stars.className = 'confetti';
  stars.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < 24; index++) {
    const seed = document.createElement('i');
    seed.style.setProperty('--i', index);
    seed.style.setProperty('--offset', (Math.random() * 92 + 4) + 'vw');
    stars.append(seed);
  }
  document.body.append(stars);
  setTimeout(() => stars.remove(), 2000);
}

function saveQuestionTime() {
  if (state.exam && !state.exam.results && questionSince) {
    const id = state.exam.ids[state.exam.index];
    state.exam.times[id] = (state.exam.times[id] || 0) + Date.now() - questionSince;
    questionSince = 0;
    save();
  }
}

function navigate() {
  saveQuestionTime();
  const previous = path;
  path = (location.hash.slice(1) || 'inicio').split('/');
  const [page, param, unitId] = path;
  const chapter = page === 'apostila' && getApostila(param);
  if (chapter?.number) {
    state.lastReading = { chapter: chapter.id, unit: chapter.units.find(unit => unit.id === unitId)?.id || chapter.units[0].id };
    save();
  }
  if (page === 'modulos' && (previous[0] !== page || previous[1] !== param)) local.search = '';
  if (page === 'modulo' && moduleById.has(Number(param))) {
    state.lastModule = Number(param);
    if (!state.visitedModules.includes(state.lastModule)) state.visitedModules.push(state.lastModule);
    local.lessonMode = 0;
    local.step = 0;
    save();
  }
  if (page === 'flashcards' && path.join('/') !== previous.join('/')) {
    Object.assign(local, { flipped: false, cardId: '', edit: '', cardView: 'due' });
  }
  if (page === 'tutor' && moduleById.has(Number(param))) switchTutor(Number(param));
  if (state.exam?.deadline && !state.exam.results && state.exam.deadline <= Date.now()) finishExam(false);
  if (page === 'simulados' && state.exam && !state.exam.results && !document.hidden) questionSince = Date.now();
  render(true);
  scrollTo(0, 0);
}
window.addEventListener('hashchange', navigate);

function makeExam(list, mode, minutes = 0) {
  if (!list.length) return;
  saveQuestionTime();
  const options = Object.fromEntries(list.map(q => [q.id, q.pairs ? shuffle(q.pairs.map(pair => pair[1])) : q.options ? shuffle(q.options) : []]));
  state.exam = { ids: list.map(q => q.id), options, mode, index: 0, answers: {}, times: {}, flagged: [], checked: {}, deadline: minutes ? Date.now() + minutes * 60000 : 0 };
  save();
  if (path[0] !== 'simulados') location.hash = 'simulados';
  else {
    questionSince = Date.now();
    render(true);
    scrollTo(0, 0);
  }
}

function activeQuestion() {
  return questionById.get(state.exam.ids[state.exam.index]);
}

function finishExam(refresh = true) {
  const exam = state.exam;
  if (!exam || exam.results) return;
  saveQuestionTime();
  let earned = 0;
  exam.results = exam.ids.map(id => {
    const question = questionById.get(id);
    const answer = exam.answers[id] || '';
    const seconds = Math.round((exam.times[id] || 0) / 1000);
    const checked = Object.hasOwn(exam.checked, id);
    const correct = checked ? exam.checked[id] : answer.trim() ? record(question, answer, seconds) : false;
    if (!checked && correct) earned += 8;
    return { id, answer, seconds, correct };
  });
  award('Simulado concluído', 12 + earned);
  if (refresh) {
    render(true);
    scrollTo(0, 0);
  }
  confetti();
}

function setQuestionAnswer(value) {
  if (!state.exam || state.exam.results) return;
  const id = activeQuestion().id;
  if (Object.hasOwn(state.exam.checked, id)) return;
  state.exam.answers[id] = value;
  save();
}

function jumpQuestion(index) {
  saveQuestionTime();
  state.exam.index = Math.max(0, Math.min(state.exam.ids.length - 1, index));
  questionSince = Date.now();
  save();
  render(true);
}

function examFeedback(text) {
  const feedback = document.querySelector('#exam-feedback');
  if (feedback) feedback.textContent = text;
}

function similarQuestion(id) {
  const q = questionById.get(id);
  if (path[0] === 'simulados' && state.exam && !state.exam.results) {
    const pool = examPool({ modules: [q.module], difficulty: q.difficulty, kinds: [] });
    const next = pool.find(item => !state.exam.ids.includes(item.id));
    if (!next) return examFeedback('Você já incluiu todas as questões semelhantes desta dificuldade.');
    const index = state.exam.index + 1;
    state.exam.ids.splice(index, 0, next.id);
    state.exam.options[next.id] = shuffle(next.pairs ? next.pairs.map(pair => pair[1]) : next.options || []);
    return jumpQuestion(index);
  }
  const list = examPool({ modules: [q.module], difficulty: 'all', kinds: [] }).filter(item => item.id !== id);
  makeExam(list.slice(0, 3), 'train');
}

function switchTutor(id) {
  const t = local.tutor;
  if (t.module === id) return;
  Object.assign(t, { module: id, messages: [], feedback: '', followup: '', draft: '', error: '', loading: false, seq: t.seq + 1 });
}

function localOral() {
  const t = local.tutor;
  if (t.loading) return;
  const module = moduleById.get(t.module);
  const value = document.querySelector('#tutor-message')?.value.trim();
  if (!value) {
    t.error = 'Escreva ou dite sua resposta primeiro.';
    render();
    return;
  }
  t.feedback = value;
  t.draft = value;
  t.error = '';
  const missing = rubric(module.oral, value).find(item => !item.found);
  t.localFollowup = missing ? 'Você consegue explicar como “' + missing.keyword + '” entra na resposta?' : 'Como você aplicaria essa explicação em um caso clínico fictício?';
  award('Treino discursivo · ' + module.title, 4);
  render(true);
}

async function sendTutor(value) {
  const t = local.tutor;
  if (!value || t.loading) return;
  const module = moduleById.get(t.module);
  const question = t.mode === 'oral' ? t.followup || module.oral.prompt : '';
  const user = { role: 'user', content: value, question };
  const pending = [...t.messages, user];
  const history = pending.slice(-7).map((item, index, recent) => ({
    role: item.role,
    content: index === recent.length - 1 ? item.content.slice(0, 4000) : [item.question, item.content].filter(Boolean).join('\n').slice(0, 2200),
  }));
  const sequence = ++t.seq;
  Object.assign(t, { loading: true, error: '', draft: value });
  render();
  try {
    const response = await fetch('/api/tutor', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history, mode: t.mode, question, context: tutorContext(module, question + ' ' + value) }),
      signal: AbortSignal.timeout(27000),
    });
    const reply = await response.json();
    if (!response.ok) throw new Error(reply.error);
    if (t.seq !== sequence) return;
    t.messages = [...pending, { role: 'assistant', content: reply.answer, report: reply.report }].slice(-12);
    if (t.mode === 'oral') {
      t.followup = reply.report?.followup || '';
      t.feedback = '';
    }
    t.draft = '';
    award('Tutor IA · ' + module.title, 2);
  } catch (error) {
    if (t.seq !== sequence) return;
    t.error = error instanceof TypeError || error.name === 'TimeoutError' ? 'O tutor online não respondeu. Use a rubrica local no Modo professora.' : error.message;
  } finally {
    if (t.seq === sequence) {
      t.loading = false;
      if (path[0] === 'tutor') render(true);
    }
  }
}

function dictate() {
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  const feedback = document.querySelector('#tutor-error');
  if (!Speech) {
    feedback.textContent = 'O ditado depende do navegador. Você pode escrever sua resposta.';
    return;
  }
  const speech = new Speech();
  speech.lang = 'pt-BR';
  speech.onresult = event => {
    const field = document.querySelector('#tutor-message');
    if (field) {
      field.value = (field.value + ' ' + event.results[0][0].transcript).trim().slice(0, 3800);
      local.tutor.draft = field.value;
      field.focus();
    }
    if (feedback.isConnected) feedback.textContent = 'Texto transcrito.';
  };
  speech.onerror = () => { if (feedback.isConnected) feedback.textContent = 'O ditado não conseguiu captar a resposta. Confira a permissão de microfone.'; };
  try {
    speech.start();
    feedback.textContent = 'Ouvindo…';
  } catch {
    feedback.textContent = 'O ditado não está disponível nesta sessão.';
  }
}

function handleGame(action, value) {
  const id = Number(path[1]);
  if (!gameExists(id)) return;
  if (action === 'game-reset') local.games[id] = newGame(id);
  else {
    const game = local.games[id];
    const points = play(game, action, value);
    if (points) {
      state.best[id] = Math.max(state.best[id] || 0, game.points);
      award(gameName(id), points);
      if (game.finished) confetti();
    }
  }
  render();
}

const actions = {
  theme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    save();
  },
  intensive() {
    state.intensive = !state.intensive;
    save();
  },
  'apostila-complete'(value) {
    if (!state.readingCompleted.includes(value)) {
      state.readingCompleted.push(value);
      award('Leitura na apostila', 5);
      announce('Unidade marcada como lida.');
    }
  },
  'apostila-exam'() {
    if (state.exam && !state.exam.results && !window.confirm('O simulado atual ainda está aberto. Começar o simulado da apostila?')) return false;
    makeExam(apostilaQuestions, 'real');
    return false;
  },
  'lesson-mode'(value) { local.lessonMode = +value; },
  visual(value) { local.step = +value; },
  'complete-lesson'(value) {
    const id = +value;
    if (!state.lessons.includes(id)) {
      state.lessons.push(id);
      award('Leitura · ' + moduleById.get(id).title, 25);
      confetti();
      announce('Leitura concluída. Você ganhou 25 XP.');
    }
  },
  'lesson-exam'(value) {
    makeExam(examPool({ modules: [+value], difficulty: 'all', kinds: [] }).slice(0, 10), 'train');
    return false;
  },
  'case-step'(value) {
    const active = local.cases[Number(path[1])];
    active.step = Math.max(0, Math.min(caseStages.length - 1, active.step + +value));
  },
  'case-answer'(value) {
    const id = Number(path[1]);
    local.cases[id].answer = cases.find(item => item.id === id).options[+value];
  },
  'case-reassess'() {
    const attempt = local.cases[Number(path[1])];
    attempt.remediate = !attempt.remediate;
    if (!attempt.remediate) attempt.answer = '';
  },
  'case-finish'(value) {
    const id = +value;
    if (!state.completedCases.includes(id)) {
      state.completedCases.push(id);
      award('Caso · ' + cases[id - 1].title, 30);
      confetti();
    }
    location.hash = 'casos';
    return false;
  },
  'exam-step'(value) { jumpQuestion(state.exam.index + +value); return false; },
  'exam-jump'(value) { jumpQuestion(+value); return false; },
  'exam-option'(value) { setQuestionAnswer(state.exam.options[activeQuestion().id][+value]); },
  'exam-order'(value) {
    const id = activeQuestion().id;
    setQuestionAnswer([...(state.exam.answers[id] || '').split(' → ').filter(Boolean), state.exam.options[id][+value]].join(' → '));
  },
  'exam-clear'() { setQuestionAnswer(''); },
  'exam-check'() {
    const question = activeQuestion();
    const exam = state.exam;
    const answer = exam.answers[question.id];
    if (!answer?.trim() || (question.type === 'match' && answer.split(' → ').filter(Boolean).length < question.pairs.length) || (question.type === 'order' && answer.split(' → ').length < question.options.length)) {
      examFeedback('Preencha toda a resposta antes de corrigir.');
      return false;
    }
    saveQuestionTime();
    const correct = record(question, answer, Math.round((exam.times[question.id] || 0) / 1000));
    exam.checked[question.id] = correct;
    award('Questão · ' + moduleById.get(question.module).title, correct ? 8 : 2);
  },
  'exam-hint'() {
    const question = activeQuestion();
    examFeedback('Releia a pergunta e procure no módulo “' + moduleById.get(question.module).title + '” o conceito que justifica sua escolha.');
    return false;
  },
  'exam-flag'() {
    const id = activeQuestion().id;
    state.exam.flagged = state.exam.flagged.includes(id) ? state.exam.flagged.filter(item => item !== id) : [...state.exam.flagged, id];
    save();
  },
  'exam-confirm'() {
    const exam = state.exam;
    const unanswered = exam.ids.filter(id => !exam.answers[id]?.trim()).length;
    if (!unanswered || window.confirm('Há ' + unanswered + ' questões em branco. Finalizar o simulado agora?')) finishExam();
    return false;
  },
  'exam-new'() { state.exam = null; save(); },
  'exam-retry'() {
    makeExam(state.exam.results.filter(item => !item.correct).map(item => questionById.get(item.id)), 'train');
    return false;
  },
  similar(value) { similarQuestion(value); return false; },
  'smart-exam'(value) { makeExam(examPool({ modules: value.split(',').map(Number), difficulty: 'all', kinds: [] }).slice(0, local.duration >= 60 ? 20 : 10), 'train'); return false; },
  'card-view'(value) { Object.assign(local, { cardView: value, cardId: '', flipped: false, edit: '' }); },
  'card-edit'(value) { local.edit = value; },
  'card-flip'(value) { local.cardId = value; local.flipped = !local.flipped; },
  'card-next'(value) { local.cardId = value; local.flipped = false; },
  'card-favorite'(value) {
    state.favorite = state.favorite.includes(value) ? state.favorite.filter(id => id !== value) : [...state.favorite, value];
    save();
  },
  'card-grade'(value) {
    const [id, grade] = value.split(':');
    state.reviews[id] = schedule(state.reviews[id], +grade);
    award('Revisão de flashcard', Number(grade) >= 2 ? 5 : 2);
    local.flipped = false;
    local.cardId = '';
    if (local.cardView !== 'due') {
      const filtered = deck().filter(card => (!path[1] || card.module === Number(path[1])) &&
        (local.cardView === 'favorites' ? state.favorite.includes(card.id) : card.id.startsWith('custom-')));
      local.cardId = filtered[(filtered.findIndex(card => card.id === id) + 1) % filtered.length]?.id || '';
    }
  },
  'review-tab'(value) { local.reviewTab = value; },
  'review-duration'(value) { local.duration = +value; },
  'connection-show'() {
    const draft = document.querySelector('#connection-text').value;
    if (draft.trim() && !local.revealed) award('Conecte os assuntos', 5);
    local.revealed = true;
    render();
    document.querySelector('#connection-text').value = draft;
    return false;
  },
  'connection-next'() { local.revealed = false; local.connection++; },
  'tutor-mode'(value) {
    Object.assign(local.tutor, { mode: value, messages: [], followup: '', draft: '', feedback: '', error: '', loading: false, seq: local.tutor.seq + 1 });
  },
  'tutor-clear'() { actions['tutor-mode'](local.tutor.mode); },
  'tutor-local'() { localOral(); return false; },
  'tutor-base'() {
    Object.assign(local.tutor, { followup: '', feedback: '', localFollowup: '', draft: '', error: '', loading: false, seq: local.tutor.seq + 1 });
  },
  'tutor-mic'() { dictate(); return false; },
  'tutor-next'() {
    const next = (local.tutor.module % modules.length) + 1;
    switchTutor(next);
    location.hash = 'tutor/' + next;
  },
  install() {
    if (!local.prompt) {
      announce('Use a opção Instalar aplicativo do navegador ou Adicionar à Tela de Início no Safari.');
      const installButton = document.querySelector('[data-action=install]');
      installButton.insertAdjacentHTML('afterend', '<p class="notice" role="status">Use a opção de instalação do navegador. No Safari, use Compartilhar e Adicionar à Tela de Início.</p>');
      return false;
    }
    local.prompt.prompt();
    local.prompt = null;
    return false;
  },
};

app.addEventListener('click', event => {
  if (event.target.closest('a[href="#main"]')) return;
  const control = event.target.closest('[data-action]');
  if (!control || control.disabled) return;
  const { action, value = '' } = control.dataset;
  if (action.startsWith('game-')) return handleGame(action, value);
  const previous = document.activeElement === control;
  if (actions[action]?.(value) === false) return;
  render();
  if (previous) {
    const fresh = [...app.querySelectorAll('[data-action]')].find(item => item.dataset.action === action && (item.dataset.value || '') === value);
    (fresh || document.querySelector('#main')).focus({ preventScroll: true });
  }
});

app.addEventListener('keydown', event => {
  const point = event.target.closest('.map-point');
  if (point && [' ', 'Enter'].includes(event.key)) {
    event.preventDefault();
    point.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    document.querySelector('.map-point')?.focus();
  }
});

app.addEventListener('submit', event => {
  const form = event.target;
  const type = form.dataset.form;
  if (!type) return;
  event.preventDefault();
  const fields = new FormData(form);
  if (type === 'search') {
    local.search = String(fields.get('query'));
    document.querySelector('#library-results').innerHTML = libraryResults(path[1], local.search);
  } else if (type === 'exam') {
    const pool = examPool({ modules: fields.getAll('module').map(Number), difficulty: fields.get('difficulty'), kinds: fields.getAll('kind') });
    const size = Number(fields.get('size'));
    if (pool.length < size) {
      document.querySelector('#exam-error').textContent = 'A seleção contém ' + pool.length + ' questões. Escolha menos questões ou amplie os filtros.';
      return;
    }
    makeExam(pool.slice(0, size), fields.get('mode'), Number(fields.get('duration')));
  } else if (type === 'card') {
    const id = local.edit === 'new' ? 'custom-' + crypto.randomUUID() : local.edit;
    const card = { id, module: Number(fields.get('module')), front: String(fields.get('front')).trim(), back: String(fields.get('back')).trim() };
    if (!card.front || !card.back) return announce('Preencha os dois lados do cartão.');
    state.custom = [...state.custom.filter(item => item.id !== id), card];
    Object.assign(local, { edit: '', cardView: 'custom', cardId: id, flipped: false });
    save();
    if (path[1] && card.module !== Number(path[1])) location.hash = 'flashcards/' + card.module;
    else render(true);
  } else if (type === 'tutor') {
    void sendTutor(String(fields.get('message')).trim());
  } else if (type === 'settings') {
    Object.assign(state, { examDate: fields.get('date'), sound: fields.has('sound'), intensive: fields.has('intensive') });
    save();
    announce('Preferências salvas.');
  }
});

app.addEventListener('input', event => {
  const input = event.target;
  if (input.dataset.input === 'answer') setQuestionAnswer(input.value);
  if (input.id === 'search') {
    local.search = input.value;
    document.querySelector('#library-results').innerHTML = libraryResults(path[1], local.search);
  }
  if (input.id === 'tutor-message') local.tutor.draft = input.value;
  if (input.dataset.note) {
    state.notes[input.dataset.note] = input.value;
    save();
  }
  const game = local.games[Number(path[1])];
  if (!game || path[0] !== 'jogo') return;
  if (input.dataset.range) {
    const { range, index } = input.dataset;
    if (range === 'ranges') game.ranges[+index] = +input.value;
    else game[range] = +input.value;
    document.querySelector('[data-range-value="' + range + '-' + index + '"]').textContent = input.value;
    document.querySelector('#game-graph').innerHTML = gameGraph(game);
  }
  if (input.dataset.cross) game.puzzle[input.dataset.cross] = input.value;
});

app.addEventListener('change', event => {
  const input = event.target;
  if (input.dataset.match !== undefined) setQuestionAnswer([...app.querySelectorAll('[data-match]')].map(item => item.value).join(' → '));
  if (input.dataset.input === 'tutor-module') location.hash = 'tutor/' + input.value;
});

app.addEventListener('dragstart', event => {
  const piece = event.target.closest('[data-drag]');
  if (piece) event.dataTransfer.setData('text/plain', piece.dataset.drag);
});
app.addEventListener('dragover', event => { if (event.target.closest('[data-drop]')) event.preventDefault(); });
app.addEventListener('drop', event => {
  if (!event.target.closest('[data-drop]')) return;
  event.preventDefault();
  const index = event.dataTransfer.getData('text/plain');
  if (/^\d+$/.test(index)) handleGame('game-order', index);
});

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#main').focus();
});
for (const type of ['pointerdown', 'keydown', 'scroll']) window.addEventListener(type, () => { lastActivity = Date.now(); }, { passive: true });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) saveQuestionTime();
  else if (path[0] === 'simulados' && state.exam && !state.exam.results) questionSince = Date.now();
  activeSince = Date.now();
  save();
});
window.addEventListener('pagehide', () => { saveQuestionTime(); save(); });
for (const type of ['online', 'offline']) window.addEventListener(type, () => {
  const indicator = document.querySelector('.connection');
  if (indicator) {
    indicator.classList.toggle('offline', !navigator.onLine);
    indicator.textContent = navigator.onLine ? 'Online' : 'Offline';
  }
});
window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); local.prompt = event; });
window.addEventListener('appinstalled', () => { local.installed = true; if (path[0] === 'ajustes') render(); });

setInterval(() => {
  const now = Date.now();
  if (!document.hidden && now - lastActivity < 180000) {
    const increment = Math.min(2, Math.round((now - activeSince) / 1000));
    state.seconds += increment;
    elapsedToSave += increment;
    if (elapsedToSave >= 15) {
      save();
      elapsedToSave = 0;
    }
  }
  activeSince = now;
  if (!state.exam?.deadline || state.exam.results) return;
  if (state.exam.deadline <= now) finishExam(path[0] === 'simulados');
  else {
    const clock = document.querySelector('#exam-clock');
    if (clock) clock.textContent = makeClock(state.exam.deadline);
  }
}, 1000);

navigate();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready).then(() => {
    local.prepared = true;
    if (path[0] === 'ajustes') render();
  }).catch(() => announce('A instalação offline não pôde ser preparada neste navegador.'));
}
