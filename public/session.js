import { modules } from './data/curriculum.js';
import { flashcards, questions, dayStamp, isCorrect } from './data/study.js';

const storageKey = 'estudo-prova-abs-v1';
const initial = {
  theme: 'light', examDate: '', intensive: false, sound: false, xp: 0, seconds: 0, days: [], lessons: [],
  history: [], attempts: [], notes: {}, reviews: {}, custom: [], favorite: [], best: {}, completedCases: [],
  lastModule: 1, visitedModules: [], exam: null, lastReading: null, readingCompleted: [],
};
export let storageAvailable = true;
let saved;
try {
  saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
} catch {
  storageAvailable = false;
}
export const state = { ...initial, ...saved };
export const moduleById = new Map(modules.map(item => [item.id, item]));
export const questionById = new Map(questions.map(item => [item.id, item]));
export const deck = () => [...flashcards, ...state.custom];
export const dueCards = () => deck().filter(card => (state.reviews[card.id]?.due || 0) <= Date.now());
export const pendingReviews = () => dueCards().filter(card => state.reviews[card.id]);
export function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
}

export function award(name, xp) {
  state.xp += xp;
  const day = dayStamp();
  if (!state.days.includes(day)) state.days.push(day);
  state.history = [{ name, xp, time: Date.now() }, ...state.history].slice(0, 60);
  save();
  if (state.sound && xp > 0) {
    try {
      const audio = new AudioContext();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.frequency.value = 540;
      gain.gain.setValueAtTime(0.07, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.13);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + 0.14);
      oscillator.onended = () => audio.close();
    } catch {}
  }
}

export function mastery(id) {
  const core = questions.filter(question => question.module === id && /^\d/.test(question.id));
  const recent = new Map(state.attempts.map(attempt => [attempt.id, attempt]));
  const understood = core.filter(question => recent.get(question.id)?.correct).length;
  return Math.round((state.lessons.includes(id) ? 25 : 0) + understood / core.length * 75);
}

export function mainStats() {
  const answered = state.attempts.length;
  const correct = state.attempts.filter(attempt => attempt.correct).length;
  const progress = Math.round(modules.reduce((total, module) => total + mastery(module.id), 0) / modules.length);
  return { answered, correct, accuracy: answered ? Math.round(correct / answered * 100) : 0, progress, level: 1 + Math.floor(state.xp / 120) };
}

export function weakModules() {
  const clinical = [21, 22, 6, 7, 13, 14, 19, 23];
  return modules.map(module => {
    const attempts = state.attempts.filter(attempt => questionById.get(attempt.id)?.module === module.id);
    const errorRate = attempts.length ? attempts.filter(item => !item.correct).length / attempts.length : 0;
    return { module, gap: mastery(module.id) - 35 * errorRate - (state.intensive && clinical.includes(module.id) ? 25 : 0) };
  }).sort((left, right) => left.gap - right.gap).map(item => item.module);
}

export function errors() {
  const latest = new Map(state.attempts.map(attempt => [attempt.id, attempt]));
  return [...latest.values()].filter(attempt => !attempt.correct && questionById.has(attempt.id)).reverse();
}

export function record(question, answer, seconds) {
  const correct = isCorrect(question, answer);
  state.attempts.push({ id: question.id, answer, correct, seconds, time: Date.now() });
  return correct;
}
