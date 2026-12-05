const text = { type: 'string' };
const schema = {
  type: 'object',
  properties: {
    explanation: text,
    feedback: {
      type: 'array',
      items: {
        type: 'object',
        properties: { concept: text, status: { type: 'string', enum: ['correto', 'a_rever', 'ausente'] }, quote: text, comment: text },
        required: ['concept', 'status', 'quote', 'comment'],
        additionalProperties: false,
      },
    },
    modelAnswer: text,
    followup: text,
  },
  required: ['explanation', 'feedback', 'modelAnswer', 'followup'],
  additionalProperties: false,
};
export const tutorFormat = model => /^openai\/gpt-oss-(20b|120b)$/.test(model)
  ? { type: 'json_schema', json_schema: { name: 'tutor_abs', strict: true, schema } }
  : { type: 'json_object' };

const fold = value => value.normalize('NFKC').toLocaleLowerCase('pt-BR').replace(/\s+/g, ' ').trim();

export function parseTutorAnswer(content, mode, studentAnswer) {
  let value;
  try {
    value = JSON.parse(content.replace(/^\s*```(?:json)?\s*|\s*```\s*$/g, ''));
  } catch {
    return mode === 'chat' ? { explanation: content, feedback: [], modelAnswer: '', followup: '' } : null;
  }
  if (!value || typeof value.explanation !== 'string' || !value.explanation.trim()) return null;
  const clean = item => typeof item === 'string' ? item.trim().slice(0, 6000) : '';
  const student = fold(studentAnswer);
  const feedback = mode === 'oral' && Array.isArray(value.feedback) ? value.feedback.slice(0, 8).flatMap(item => {
    const concept = clean(item?.concept);
    const comment = clean(item?.comment);
    const quote = clean(item?.quote).replace(/^[“"']|[”"']$/g, '');
    if (!concept || !comment || !['correto', 'a_rever', 'ausente'].includes(item.status)) return [];
    if (item.status === 'ausente') return [{ concept, status: item.status, comment, quote: '' }];
    if (fold(quote).length < 3 || !student.includes(fold(quote))) return [];
    return [{ concept, status: item.status, comment, quote }];
  }) : [];
  return { explanation: clean(value.explanation), feedback, modelAnswer: mode === 'oral' ? clean(value.modelAnswer) : '', followup: clean(value.followup) };
}
