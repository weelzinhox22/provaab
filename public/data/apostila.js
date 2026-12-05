const file = new URL('../PhysioStudy_Apostila.md', import.meta.url);
const material = file.protocol === 'file:' ? await (await import('node:fs/promises')).readFile(file, 'utf8') : await fetch(file).then(response => {
  if (!response.ok) throw Error('Apostila indisponível.');
  return response.text();
});

// Original exercise and progress IDs keep their existing module associations.
const moduleMap = [
  [6], [1, 3, 4, 5], [2], [7], [7, 2], [8], [11], [10], [12, 9], [14], [15], [17], [18], [19], [16],
];
const extraIds = ['inicio', 'caso-principal', 'casos-integrados', 'simulado', 'revisao', 'referencias'];
let extraIndex = 0;
const normalized = material.replaceAll('\r\n', '\n').trim();
export const apostila = normalized.split(/\n(?=# )/).map(block => {
  const [header, ...lines] = block.split('\n');
  const title = header.replace(/^# /, '');
  const chapter = title.match(/^(\d{2}) — (.+)$/);
  const id = chapter ? String(Number(chapter[1])) : extraIds[extraIndex++];
  const units = [];
  let unit = { id: 'abertura', title: '', lines: [] };
  for (const line of lines) {
    if (line.startsWith('## ')) {
      if (unit.lines.some(text => text.trim())) units.push(unit);
      const title = line.slice(3);
      const numbered = title.match(/^(\d+\.\d+) (.+)$/);
      unit = { id: numbered?.[1] || String(units.length + 1), title: numbered?.[2] || title, lines: [] };
    } else unit.lines.push(line);
  }
  if (unit.lines.some(text => text.trim())) units.push(unit);
  return { id, number: chapter?.[1], title: chapter?.[2] || title, modules: chapter ? moduleMap[Number(id) - 1] : [], units: units.map(({ lines, ...item }) => ({ ...item, text: lines.join('\n').trim() })) };
});
export const chapters = apostila.filter(section => section.number);
const byId = new Map(apostila.map(section => [section.id, section]));
export const getApostila = id => byId.get(id);
export function passagesForModule(id) {
  const chaptersForModule = chapters.filter(chapter => chapter.modules.includes(id));
  const focus = { 1: ['2.1', '2.2', '2.5', '2.7'], 3: ['2.4', '2.5'], 4: ['2.3'], 5: ['2.6'], 7: ['4.1', '4.3', '4.4', '4.5'], 9: ['9.1', '9.3'], 12: ['9.2', '9.4', '9.5'] }[id];
  if (chaptersForModule.length) return chaptersForModule.flatMap(chapter => chapter.units.filter(unit => !focus || focus.includes(unit.id)).map(unit => ({ ...unit, chapter })));
  const clinical = byId.get('caso-principal');
  const indexes = { 13: [3], 20: [5], 21: [0, 1], 22: [3], 23: [2, 3, 4, 5, 6], 24: [0, 5] }[id] || [];
  return indexes.map(index => clinical.units[index]).filter(Boolean).map(unit => ({ ...unit, chapter: clinical }));
}

export const apostilaCards = chapters.flatMap(chapter => chapter.units.flatMap(unit =>
  [...unit.text.matchAll(/^\*\*Q(\d+)\. (.+?)\*\* (.+)$/gm)].map(([, number, front, back]) => ({
    id: 'apostila-f-' + chapter.id + '-' + number, module: chapter.modules[0], front, back: back.replace(/^Resposta-modelo:\s*/i, ''),
  }))
));

const exam = byId.get('simulado');
const keys = new Map([...exam.units.at(-1).text.matchAll(/^\|\s*(\d+)\s*\|\s*([A-D])\s*\|\s*(.*?)\s*\|$/gm)].map(([, id, letter, explanation]) => [Number(id), { letter, explanation }]));
const examModules = [1, 5, 2, 2, 7, 7, 8, 21, 11, 10, 12, 14, 14, 15, 17, 18, 19, 19, 16, 20];
export const apostilaQuestions = [...exam.units[0].text.matchAll(/^(\d+)\. (.+?)\s+A\) (.+?);\s*B\) (.+?);\s*C\) (.+?);\s*D\) (.+)$/gm)]
  .map(([, number, prompt, ...options]) => {
    const id = Number(number);
    const key = keys.get(id);
    return { id: 'apostila-q-' + id, module: examModules[id - 1], type: 'choice', prompt, options, correct: options['ABCD'.indexOf(key.letter)], explanation: key.explanation, difficulty: 1 };
  });
