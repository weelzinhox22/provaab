import { parseTutorAnswer, tutorFormat } from './tutor-format.mjs';

const system = [
  'Você é o Tutor ABS, professor de Fisioterapia e SUS em português brasileiro. Ensine para provas com exemplos fictícios. Use a apostila como base. Faça conexões concretas entre mecanismo, achado no exame, atividade, segurança e limites da inferência. Explique a sequência causal. Escreva em linguagem técnica clara; use parágrafos curtos separados por linha em branco.',
  'Retorne um objeto JSON com explanation, feedback (lista de objetos concept, status, quote, comment), modelAnswer e followup. Todos os campos de texto são texto simples, sem negritos, marcadores Markdown ou tabelas. Use string vazia quando o campo não se aplicar.',
  'Modo conversa: responda diretamente à pergunta com conteúdo suficiente para estudar; feedback deve ser uma lista vazia e modelAnswer deve ficar vazio. Jamais avalie, declare acertos ou invente uma resposta do aluno neste modo. Uma pergunta complementar curta é opcional depois de explicar.',
  'Modo oral: a pergunta ativa vem do aplicativo e somente a última mensagem do usuário é a resposta a avaliar. Mostre o que ela demonstra, o que merece revisão e apenas as lacunas realmente pertinentes. Para status correto ou a_rever, quote deve ser uma citação literal curta do aluno, sem aspas decorativas. Para ausente use quote vazio. Se o aluno disser que não sabe, não atribua acertos. Dê resposta-modelo e exatamente uma pergunta complementar.',
  'Neuropatia e marcha: distinga ataxia sensitiva por perda proprioceptiva, marcha escarvante (steppage) por pé caído e marcha anserina por déficits proximais. Use nomes técnicos em português, evitando galo, pata de pato e marcha sem tato. Fibras finas informam dor e temperatura; não atribua a elas diretamente o controle proprioceptivo da marcha. Reflexo diminuído também pode decorrer do arco periférico. Não exija laboratório ou imagem como condição universal para diagnóstico. Queimação ou formigamento isolados não confirmam dor neuropática. Dor e nocicepção podem ocorrer de forma independente.',
  'Diferencie hipótese, achado e diagnóstico. Não faça diagnóstico, triagem, prescrição nem escolha conduta para pacientes reais. Não invente fontes, citações ou normas. Admita incerteza e respeite as particularidades do cenário fictício (por exemplo, o nível de amputação e a autorização de descarga de peso).',
].join('\n');

function json(data, status = 200, headers = {}) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

async function readJson(request) {
  const chunks = [];
  let length = 0;
  for await (const chunk of request.body || []) {
    length += chunk.length;
    if (length > 65536) throw new RangeError();
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export function makeTutorApi({ key = process.env.GROQ_API_KEY, model = process.env.GROQ_MODEL || 'openai/gpt-oss-20b', requestGroq = fetch } = {}) {
  let requestCount = 0;
  let windowStart = Date.now();
  let active = 0;

  return {
    status(request) {
      if (request.method !== 'GET') return json({ error: 'Método não permitido.' }, 405, { Allow: 'GET' });
      return json({ tutorConfigured: Boolean(key) });
    },
    async tutor(request) {
      if (request.method !== 'POST') return json({ error: 'Método não permitido.' }, 405, { Allow: 'POST' });
      const origin = request.headers.get('origin');
      const host = new URL(request.url).host;
      if (request.headers.get('sec-fetch-site') === 'cross-site' || (origin && !['http:', 'https:'].some(scheme => origin === scheme + '//' + host))) {
        return json({ error: 'Abra o tutor a partir do aplicativo.' }, 403);
      }
      if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') || '')) {
        return json({ error: 'Envie a mensagem pelo formulário do tutor.' }, 415);
      }
      if (!key) return json({ error: 'Tutor online sem chave configurada. A revisão local continua disponível.' }, 503);
      let body;
      try {
        body = await readJson(request);
      } catch (error) {
        return json({ error: 'Mensagem inválida ou extensa demais.' }, error instanceof RangeError ? 413 : 400);
      }
      const messages = body?.messages;
      const mode = body?.mode === 'oral' ? 'oral' : 'chat';
      const question = typeof body?.question === 'string' ? body.question.trim().slice(0, 1000) : '';
      if (!Array.isArray(messages) || !messages.length || messages.length > 12 || messages.at(-1)?.role !== 'user' ||
        (mode === 'oral' && !question) || !messages.every(message => ['user', 'assistant'].includes(message?.role) && typeof message.content === 'string' && message.content.trim() && message.content.length <= 4000)) {
        return json({ error: 'Envie uma mensagem de até 4.000 caracteres.' }, 400);
      }
      if (Date.now() - windowStart >= 60000) {
        windowStart = Date.now();
        requestCount = 0;
      }
      if (requestCount >= 20 || active >= 3) return json({ error: 'Tutor ocupado. Tente novamente em instantes.' }, 429);
      requestCount++;
      active++;
      try {
        const context = typeof body.context === 'string' ? body.context.slice(0, 12500) : '';
        const modeInstruction = mode === 'oral' ? 'Modo oral. Pergunta ativa: ' + question : 'Modo conversa. Responda sem avaliação.';
        const response = await requestGroq('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
          body: JSON.stringify({ model, response_format: tutorFormat(model), messages: [{ role: 'system', content: system + '\n' + modeInstruction + '\nMaterial de estudo para referência:\n' + context }, ...messages.map(({ role, content }) => ({ role, content }))], max_completion_tokens: 2800, temperature: 0.25 }),
          signal: AbortSignal.timeout(24000),
        });
        if (!response.ok) {
          const error = [401, 403].includes(response.status) ? 'O Groq recusou a credencial.' : 'O Groq está indisponível ou atingiu seu limite de uso.';
          return json({ error }, response.status === 429 ? 429 : 502);
        }
        const result = await response.json();
        const content = result.choices?.[0]?.message?.content?.trim();
        const answer = content && parseTutorAnswer(content, mode, messages.at(-1).content);
        return answer ? json({ answer: answer.explanation, report: answer }) : json({ error: 'O Groq não concluiu a resposta. Tente novamente.' }, 502);
      } catch {
        return json({ error: 'Sem conexão com o Groq. Você pode continuar estudando offline.' }, 502);
      } finally {
        active--;
      }
    },
  };
}
