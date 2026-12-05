import { modules } from './curriculum.js';
import { cases } from './cases.js';
import { apostilaCards, apostilaQuestions, chapters, passagesForModule } from './apostila.js';

export const normalize = value => String(value).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR').trim();
export function shuffle(items, random = Math.random) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [next[index], next[swap]] = [next[swap], next[index]];
  }
  return next;
}

export const painPath = ['Nociceptor', 'Primeiro neurônio', 'Gânglio da raiz dorsal', 'Corno posterior', 'Segundo neurônio', 'Cruzamento medular', 'Trato espinotalâmico', 'Tálamo', 'Terceiro neurônio', 'Córtex'];
export const landmarks = [
  ['C5', 'Lateral do braço', 45, 76], ['C6', 'Polegar', 24, 144], ['C7', 'Dedo médio', 18, 165], ['C8', 'Dedo mínimo', 29, 164],
  ['T1', 'Antebraço medial', 51, 123], ['T4', 'Linha mamilar', 85, 83], ['T10', 'Umbigo', 100, 116],
  ['L1', 'Região inguinal', 88, 142], ['L2', 'Coxa anterior', 83, 165], ['L3', 'Joelho medial', 94, 204],
  ['L4', 'Maléolo medial', 92, 256], ['L5', 'Dorso do pé junto ao hálux', 102, 276], ['S1', 'Borda lateral do pé', 65, 277],
  ['S2', 'Face posterior da coxa', 118, 175, true],
];

const moduleQuestions = modules.flatMap(module => module.facts.map((fact, index, facts) => {
  const distractors = [1, 4, 7].map(distance => facts[(index + distance) % facts.length]);
  const type = index === 5 ? 'vf' : index === 9 ? 'gap' : index % 3 === 0 ? 'choice' : 'definition';
  const falseStatement = module.id % 2 === 0;
  const question = { id: module.id + '-' + index, module: module.id, type, difficulty: index % 3, explanation: fact.term + '. ' + fact.description };
  if (type === 'vf') return { ...question, prompt: fact.term + ' — ' + (falseStatement ? distractors[0].description : fact.description), options: ['Verdadeiro', 'Falso'], correct: falseStatement ? 'Falso' : 'Verdadeiro' };
  if (type === 'gap') return { ...question, prompt: 'Complete com o termo da aula: _____ — ' + fact.description, correct: fact.term };
  if (type === 'choice') return { ...question, prompt: 'Qual descrição corresponde a ' + fact.term + '?', options: [fact.description, ...distractors.map(item => item.description)], correct: fact.description };
  return { ...question, prompt: fact.description + ' Qual conceito corresponde à descrição?', options: [fact.term, ...distractors.map(item => item.term)], correct: fact.term };
}));

export const questions = [
  ...moduleQuestions,
  ...cases.map(item => ({ id: 'case-' + item.id, module: item.modules[0], modules: item.modules, type: 'case', prompt: item.intro + ' ' + item.exam + ' ' + item.prompt, options: item.options, correct: item.correct, explanation: item.explanation, difficulty: 2 })),
  ...modules.map(module => ({ id: 'oral-' + module.id, module: module.id, type: 'written', ...module.oral, correct: module.oral.model, explanation: module.oral.model, difficulty: 2 })),
  ...landmarks.map(([root, region, x, y, back]) => ({ id: 'anatomy-' + root, module: 8, type: 'image', prompt: 'Qual raiz corresponde à região destacada no mapa esquemático?', options: [root, ...landmarks.filter(item => item[0] !== root).slice(4, 7).map(item => item[0]).filter(item => item !== root), 'S3'].slice(0, 4), diagram: { x, y, back }, correct: root, explanation: root + ' é uma referência para ' + region.toLowerCase() + '. Os territórios apresentam sobreposição e variações.', difficulty: 1 })),
  { id: 'path', module: 2, type: 'order', prompt: 'Organize do estímulo periférico ao córtex.', options: painPath, correct: painPath.join(' → '), explanation: 'O aferente primário entra pela raiz dorsal. O segundo neurônio cruza e sobe; o terceiro alcança o córtex.', difficulty: 2 },
  { id: 'sarcomere', module: 9, type: 'order', prompt: 'Ordene do impulso do neurônio motor ao início da produção de força.', options: ['Liberação de acetilcolina', 'Despolarização em túbulos T', 'Liberação de cálcio', 'Ligação à troponina', 'Interação actina–miosina'], correct: 'Liberação de acetilcolina → Despolarização em túbulos T → Liberação de cálcio → Ligação à troponina → Interação actina–miosina', explanation: 'O potencial muscular leva à liberação de cálcio e à exposição de sítios de ligação da actina.', difficulty: 2 },
  { id: 'matching', module: 10, type: 'match', prompt: 'Associe cada fibra a seu perfil predominante.', pairs: [['Tipo I', 'Lenta e oxidativa'], ['Tipo IIa', 'Rápida e intermediária'], ['Tipo IIx', 'Rápida e mais glicolítica']], correct: 'Lenta e oxidativa → Rápida e intermediária → Rápida e mais glicolítica', explanation: 'A associação resume propriedades médias dos tipos; o recrutamento depende da tarefa.', difficulty: 1 },
  { id: 'cif-match', module: 14, type: 'match', prompt: 'Associe o achado da vinheta à categoria da CIF.', pairs: [['Força reduzida', 'Função'], ['Escadas sem corrimão', 'Barreira ambiental'], ['Andar até a escola', 'Atividade']], correct: 'Função → Barreira ambiental → Atividade', explanation: 'A CIF separa funções do corpo, tarefas e características do ambiente.', difficulty: 1 },
  { id: 'diagram-medula', module: 2, type: 'image', prompt: 'Qual estrutura está em destaque no diagrama da medula?', options: ['Corno posterior', 'Corno anterior', 'Piramidal', 'Tálamo'], correct: 'Corno posterior', explanation: 'A aferência sensitiva chega pela raiz dorsal e encontra circuitos no corno posterior.', diagram: { cord: true }, difficulty: 1 },
  ...apostilaQuestions,
];

export const flashcards = [...modules.flatMap(module => module.facts.map((item, index) => ({
  id: 'f-' + module.id + '-' + index, module: module.id, front: item.term, back: item.description,
}))), ...apostilaCards];

const alternatives = {
  nocicepção: ['codificação neural', 'sinal nociceptivo'],
  experiência: ['vivência', 'percepção'],
  somatossensorial: ['somato sensorial', 'sistema sensitivo'],
  'corno posterior': ['corno dorsal'],
  comissura: ['cruza na medula', 'cruzamento medular'],
  facilitação: ['aumento da transmissão', 'facilitar'],
  tecido: ['tecidual'],
  inss: ['instituto nacional do seguro social', 'meu inss'],
  contribuição: ['contributivo', 'contribuir'],
  barreira: ['obstáculo', 'dificuldade de acesso'],
  família: ['parentesco', 'composição familiar'],
};

export const rubric = (question, answer) => {
  const words = normalize(answer);
  return question.keywords.map(keyword => ({
    keyword,
    found: [keyword, ...(alternatives[keyword.toLowerCase()] || [])].some(term => words.includes(normalize(term))),
  }));
};

export function isCorrect(question, answer) {
  if (question.type === 'written') {
    const matches = rubric(question, answer);
    return matches.filter(item => item.found).length >= Math.ceil(matches.length * 2 / 3);
  }
  return normalize(answer).replace(/[^\p{L}\p{N}]/gu, '') === normalize(question.correct).replace(/[^\p{L}\p{N}]/gu, '');
}

export function schedule(previous, grade, now = Date.now()) {
  const interval = previous?.interval || 1;
  const intervals = [0, Math.max(1, Math.round(interval * 1.2)), Math.max(3, Math.round(interval * 2)), Math.max(6, Math.round(interval * 3))];
  return { interval: intervals[grade], due: now + (grade === 0 ? 600000 : intervals[grade] * 86400000) };
}

export function dayStamp(time = Date.now()) {
  const date = new Date(time);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(part => String(part).padStart(2, '0')).join('-');
}

export function streak(days, current = new Date()) {
  const date = new Date(current);
  if (!days.includes(dayStamp(date))) date.setDate(date.getDate() - 1);
  let count = 0;
  while (days.includes(dayStamp(date))) {
    count++;
    date.setDate(date.getDate() - 1);
  }
  return count;
}

export function examPool({ modules: selected, difficulty, kinds }) {
  const pool = questions.filter(question => (
    (!selected.length || (question.modules || [question.module]).some(id => selected.includes(id))) &&
    (difficulty === 'all' || question.difficulty === Number(difficulty)) &&
    (!kinds.length || kinds.includes(question.type === 'definition' ? 'choice' : question.type))
  ));
  if (selected.length !== 1 && kinds.length === 0) {
    const clinical = shuffle(pool.filter(question => question.type === 'case'));
    const theory = shuffle(pool.filter(question => question.type !== 'case'));
    return clinical.flatMap((question, index) => [question, ...theory.slice(index * 2, index * 2 + 2)]).concat(theory.slice(clinical.length * 2));
  }
  return shuffle(pool);
}

export function tutorContext(module, message) {
  const terms = new Set((normalize(message).match(/[\p{L}\p{N}]{4,}/gu) || []).filter(term =>
    !['qual', 'quais', 'sobre', 'como', 'pode', 'explique', 'paciente', 'responda', 'porque', 'quando', 'para', 'pelo', 'pela'].includes(term)));
  const preferred = passagesForModule(module.id);
  const candidates = new Map(preferred.map(unit => [unit.chapter.id + '/' + unit.id, { unit, rank: 2 }]));
  for (const chapter of chapters) for (const unit of chapter.units) {
    const key = chapter.id + '/' + unit.id;
    if (!candidates.has(key)) candidates.set(key, { unit: { ...unit, chapter }, rank: 0 });
  }
  const relevant = [...candidates.values()].map(({ unit, rank }) => {
    const title = normalize(unit.title);
    const body = normalize(unit.text);
    for (const term of terms) rank += title.includes(term) ? 5 : body.includes(term) ? 2 : 0;
    return { unit, rank };
  }).filter(item => item.rank > 0).sort((left, right) => right.rank - left.rank).slice(0, 3);
  const passages = relevant.map(({ unit }) => unit.chapter.title + ' · ' + unit.title + '\n' + unit.text.slice(0, 3300));
  return [module.title, module.intro, ...passages, module.application, ...module.facts.map(({ term, description }) => term + ': ' + description)].join('\n').slice(0, 12500);
}
