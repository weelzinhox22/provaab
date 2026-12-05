import assert from 'node:assert/strict';
import { test } from 'node:test';
import { modules } from '../public/data/curriculum.js';
import { cases, caseStages } from '../public/data/cases.js';
import { apostilaCards, apostilaQuestions, chapters, getApostila } from '../public/data/apostila.js';
import { examPool, flashcards, isCorrect, questions, schedule, streak, tutorContext } from '../public/data/study.js';
import { markdown } from '../public/markdown.js';
import { parseTutorAnswer } from '../tutor-format.mjs';
import statusFunction from '../api/status.js';
import tutorFunction from '../api/tutor.js';
import { arcadeGame, gameExists, newGame, play } from '../public/arcade.js';
import { makeServer } from '../server.mjs';

test('conteúdo contempla o catálogo, associações e alternativas válidas', () => {
  assert.equal(modules.length, 24);
  assert.equal(cases.length, 25);
  assert.ok(questions.length >= 300);
  assert.ok(flashcards.length >= 300);
  assert.equal(new Set(questions.map(question => question.id)).size, questions.length);
  assert.equal(new Set(questions.map(question => question.prompt)).size, questions.length - 13);
  for (const module of modules) assert.ok(module.refs.every(ref => ref?.[1].startsWith('https://')));
  for (const item of cases) for (const [, property] of caseStages) assert.ok(item[property]);
  for (const question of questions) {
    assert.ok(modules.some(module => module.id === question.module));
    if (question.options) assert.equal(new Set(question.options).size, question.options.length);
    if (question.options && question.type !== 'order') assert.ok(question.options.includes(question.correct), question.id);
  }
});

test('filtros, correção sem acento, repetição e sequência de estudos', () => {
  const exam = examPool({ modules: [8], difficulty: 1, kinds: ['image'] });
  assert.equal(exam.length, 14);
  const gap = questions.find(question => question.type === 'gap');
  assert.equal(isCorrect(gap, gap.correct.normalize('NFD').replace(/\p{Diacritic}/gu, '')), true);
  assert.equal(isCorrect(gap, ''), false);
  assert.deepEqual(schedule(null, 0, 1000), { due: 601000, interval: 0 });
  assert.equal(schedule({ interval: 4 }, 3, 1000).interval, 12);
  assert.equal(streak(['2026-12-03', '2026-12-04'], new Date(2026, 11, 5)), 2);
});

test('apostila preserva unidades, questões, cartões e formatação legível', () => {
  assert.equal(chapters.length, 15);
  assert.equal(chapters.reduce((total, chapter) => total + chapter.units.length, 0), 86);
  assert.equal(apostilaQuestions.length, 20);
  assert.equal(apostilaCards.length, 48);
  assert.equal(getApostila('caso-principal').units.length, 7);
  const content = markdown(getApostila('2').units.find(unit => unit.id === '2.2').text);
  assert.match(content, /<table><thead>/);
  assert.match(content, /<th scope="col">Mielina/);
  const reply = markdown('\\*\\*Tutor ABS\\*\\* &#x20; <img src=x>');
  assert.match(reply, /<strong>Tutor ABS<\/strong>/);
  assert.doesNotMatch(reply, /&#x20;|<img/);
  assert.match(tutorContext(modules[0], 'neuropatia diabética e marcha'), /neuropatia diabética/i);
});

test('tutor limita a avaliação ao modo oral e a citações reais do aluno', () => {
  const payload = JSON.stringify({ explanation: 'Vamos comparar os conceitos.', feedback: [
    { concept: 'Marcha', status: 'correto', quote: 'perda proprioceptiva', comment: 'A localização é coerente.' },
    { concept: 'Via', status: 'correto', quote: 'fascículo grácil', comment: 'Citação inexistente.' },
    { concept: 'Dorsiflexão', status: 'ausente', quote: '', comment: 'A força precisa ser discutida.' },
  ], modelAnswer: 'Modelo.', followup: 'O que diferencia os dois padrões?' });
  assert.deepEqual(parseTutorAnswer(payload, 'chat', 'perda proprioceptiva').feedback, []);
  assert.equal(parseTutorAnswer(payload, 'chat', 'perda proprioceptiva').modelAnswer, '');
  const oral = parseTutorAnswer(payload, 'oral', 'A perda proprioceptiva pode causar ataxia sensitiva.');
  assert.deepEqual(oral.feedback.map(item => item.concept), ['Marcha', 'Dorsiflexão']);
  assert.equal(parseTutorAnswer('Retorno fora do formato.', 'oral', 'Qualquer resposta.'), null);
});

test('Vercel pode executar as funções sem iniciar o servidor local', async () => {
  const status = await statusFunction.fetch(new Request('https://provaab.vercel.app/api/status'));
  assert.equal(status.status, 200);
  assert.deepEqual(await status.json(), { tutorConfigured: Boolean(process.env.GROQ_API_KEY) });

  const request = new Request('https://provaab.vercel.app/api/tutor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'https://provaab.vercel.app' },
    body: '{}',
  });
  const response = await tutorFunction.fetch(request);
  assert.equal(response.status, process.env.GROQ_API_KEY ? 400 : 503);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
});

test('todos os jogos abrem e os principais tipos registram progresso', () => {
  for (let id = 1; id <= 21; id++) {
    assert.ok(gameExists(id));
    assert.match(arcadeGame(newGame(id)), /PHYSIO ARCADE/);
  }
  const gate = newGame(2);
  gate.ranges = [100, 10, 0, 100];
  assert.equal(play(gate, 'game-check'), 10);
  gate.ranges = [0, 100, 100, 0];
  assert.equal(play(gate, 'game-check'), 10);
  assert.equal(gate.finished, true);
  const arcade = newGame(11);
  play(arcade, 'game-check');
  assert.equal(arcade.points, 0);
  for (const name of ['8ª Conferência Nacional de Saúde · 1986', 'Constituição Federal · 1988', 'Lei 8.080 · setembro de 1990', 'Lei 8.142 · dezembro de 1990', 'Decreto 7.508 · 2011']) play(arcade, 'game-order', arcade.pool.indexOf(name));
  assert.equal(play(arcade, 'game-check'), 10);
  assert.equal(arcade.finished, true);
});

test('servidor prepara o PWA e usa Groq exclusivamente no servidor', async t => {
  const key = 'test-only';
  const server = await makeServer({
    key,
    async requestGroq(url, request) {
      assert.equal(url, 'https://api.groq.com/openai/v1/chat/completions');
      assert.equal(request.headers.Authorization, 'Bearer ' + key);
      assert.match(JSON.parse(request.body).messages[0].content, /Tutor ABS/);
      return Response.json({ choices: [{ message: { content: 'Resposta simulada do Groq.' } }] });
    },
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const origin = 'http://127.0.0.1:' + server.address().port;
  const worker = await (await fetch(origin + '/sw.js')).text();
  assert.match(worker, /estudo-abs-[a-f0-9]{12}/);
  assert.match(worker, /\/data\/cases\.js/);
  assert.equal((await fetch(origin + '/.env')).status, 404);
  const headers = { 'Content-Type': 'application/json' };
  let reply = await fetch(origin + '/api/tutor', { method: 'POST', headers, body: JSON.stringify({ messages: [{ role: 'user', content: 'O que é CIF?' }] }) });
  assert.equal(reply.status, 200);
  assert.equal((await reply.json()).answer, 'Resposta simulada do Groq.');
  const pdf = await fetch(origin + '/PhysioStudy_Apostila_Completa.pdf');
  assert.equal(pdf.headers.get('content-type'), 'application/pdf');
  assert.equal(Buffer.from(await pdf.arrayBuffer()).subarray(0, 4).toString(), '%PDF');
  assert.match(worker, /PhysioStudy_Apostila\.md/);
  reply = await fetch(origin + '/api/tutor', { method: 'POST', headers: { ...headers, Origin: 'https://elsewhere.invalid' }, body: '{}' });
  assert.equal(reply.status, 403);
  reply = await fetch(origin + '/api/tutor', { method: 'POST', headers, body: '{}' });
  assert.equal(reply.status, 400);
});
