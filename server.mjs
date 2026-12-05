import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseTutorAnswer, tutorFormat } from './tutor-format.mjs';

const root = fileURLToPath(new URL('./public/', import.meta.url));
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.md': 'text/markdown', '.pdf': 'application/pdf' };
const system = [
  'Você é o Tutor ABS, professor de Fisioterapia e SUS em português brasileiro. Ensine para provas com exemplos fictícios. Use a apostila como base. Faça conexões concretas entre mecanismo, achado no exame, atividade, segurança e limites da inferência. Explique a sequência causal. Escreva em linguagem técnica clara; use parágrafos curtos separados por linha em branco.',
  'Retorne um objeto JSON com explanation, feedback (lista de objetos concept, status, quote, comment), modelAnswer e followup. Todos os campos de texto são texto simples, sem negritos, marcadores Markdown ou tabelas. Use string vazia quando o campo não se aplicar.',
  'Modo conversa: responda diretamente à pergunta com conteúdo suficiente para estudar; feedback deve ser uma lista vazia e modelAnswer deve ficar vazio. Jamais avalie, declare acertos ou invente uma resposta do aluno neste modo. Uma pergunta complementar curta é opcional depois de explicar.',
  'Modo oral: a pergunta ativa vem do aplicativo e somente a última mensagem do usuário é a resposta a avaliar. Mostre o que ela demonstra, o que merece revisão e apenas as lacunas realmente pertinentes. Para status correto ou a_rever, quote deve ser uma citação literal curta do aluno, sem aspas decorativas. Para ausente use quote vazio. Se o aluno disser que não sabe, não atribua acertos. Dê resposta-modelo e exatamente uma pergunta complementar.',
  'Neuropatia e marcha: distinga ataxia sensitiva por perda proprioceptiva, marcha escarvante (steppage) por pé caído e marcha anserina por déficits proximais. Use nomes técnicos em português, evitando galo, pata de pato e marcha sem tato. Fibras finas informam dor e temperatura; não atribua a elas diretamente o controle proprioceptivo da marcha. Reflexo diminuído também pode decorrer do arco periférico. Não exija laboratório ou imagem como condição universal para diagnóstico. Queimação ou formigamento isolados não confirmam dor neuropática. Dor e nocicepção podem ocorrer de forma independente.',
  'Diferencie hipótese, achado e diagnóstico. Não faça diagnóstico, triagem, prescrição nem escolha conduta para pacientes reais. Não invente fontes, citações ou normas. Admita incerteza e respeite as particularidades do cenário fictício (por exemplo, o nível de amputação e a autorização de descarga de peso).',
].join('\n');

export async function loadAssets() {
  const paths = (await readdir(root, { recursive: true, withFileTypes: true }))
    .filter(entry => entry.isFile() && mime[extname(entry.name)])
    .map(entry => relative(root, join(entry.parentPath, entry.name)).replaceAll('\\', '/')).sort();
  const assets = new Map(await Promise.all(paths.map(async path => ['/' + path, await readFile(join(root, path))])));
  const worker = assets.get('/sw.js');
  const shell = [...assets.keys()].filter(path => path !== '/sw.js');
  const hash = createHash('sha256');
  for (const [path, content] of assets) hash.update(path).update(content);
  const version = hash.digest('hex').slice(0, 12);
  assets.set('/sw.js', Buffer.from(worker.toString().replace('__BUILD_VERSION__', version).replace('/*__APP_SHELL__*/[]', JSON.stringify(shell))));
  return assets;
}

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

async function readJson(req) {
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    length += chunk.length;
    if (length <= 65536) chunks.push(chunk);
  }
  if (length > 65536) throw new RangeError();
  return JSON.parse(Buffer.concat(chunks).toString());
}

export async function makeServer({ key = process.env.GROQ_API_KEY, model = process.env.GROQ_MODEL || 'openai/gpt-oss-20b', requestGroq = fetch } = {}) {
  const assets = await loadAssets();
  let requestCount = 0;
  let windowStart = Date.now();
  let active = 0;

  return createServer({ requestTimeout: 30000 }, async (req, res) => {
    const pathname = req.url.split('?')[0];
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'");
    if (pathname === '/api/status' && req.method === 'GET') return json(res, 200, { tutorConfigured: Boolean(key) });
    if (pathname === '/api/tutor' && req.method === 'POST') {
      if (req.headers['sec-fetch-site'] === 'cross-site' || (req.headers.origin && !['http:', 'https:'].some(scheme => req.headers.origin === scheme + '//' + req.headers.host))) {
        return json(res, 403, { error: 'Abra o tutor a partir do aplicativo.' });
      }
      if (!req.headers['content-type']?.startsWith('application/json')) return json(res, 415, { error: 'Envie a mensagem pelo formulário do tutor.' });
      if (!key) return json(res, 503, { error: 'Tutor online sem chave configurada. A revisão local continua disponível.' });
      let body;
      try {
        body = await readJson(req);
      } catch (error) {
        return json(res, error instanceof RangeError ? 413 : 400, { error: 'Mensagem inválida ou extensa demais.' });
      }
      const messages = body?.messages;
      const mode = body?.mode === 'oral' ? 'oral' : 'chat';
      const question = typeof body?.question === 'string' ? body.question.trim().slice(0, 1000) : '';
      if (!Array.isArray(messages) || !messages.length || messages.length > 12 || messages.at(-1)?.role !== 'user' ||
        (mode === 'oral' && !question) || !messages.every(message => ['user', 'assistant'].includes(message?.role) && typeof message.content === 'string' && message.content.trim() && message.content.length <= 4000)) {
        return json(res, 400, { error: 'Envie uma mensagem de até 4.000 caracteres.' });
      }
      if (Date.now() - windowStart >= 60000) {
        windowStart = Date.now();
        requestCount = 0;
      }
      if (requestCount >= 20 || active >= 3) return json(res, 429, { error: 'Tutor ocupado. Tente novamente em instantes.' });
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
          return json(res, response.status === 429 ? 429 : 502, { error });
        }
        const result = await response.json();
        const content = result.choices?.[0]?.message?.content?.trim();
        const answer = content && parseTutorAnswer(content, mode, messages.at(-1).content);
        return answer ? json(res, 200, { answer: answer.explanation, report: answer }) : json(res, 502, { error: 'O Groq não concluiu a resposta. Tente novamente.' });
      } catch {
        return json(res, 502, { error: 'Sem conexão com o Groq. Você pode continuar estudando offline.' });
      } finally {
        active--;
      }
    }
    const path = pathname === '/' ? '/index.html' : pathname;
    const file = assets.get(path);
    if (!file || !['HEAD', 'GET'].includes(req.method)) return json(res, 404, { error: 'Página não encontrada.' });
    const mimeType = mime[extname(path)];
    res.writeHead(200, { 'Content-Type': mimeType + (/^(image\/png|application\/pdf)$/.test(mimeType) ? '' : '; charset=utf-8'), 'Content-Length': file.length, 'Cache-Control': 'no-cache' });
    res.end(req.method === 'HEAD' ? undefined : file);
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const server = await makeServer();
  const host = process.env.HOST || '127.0.0.1';
  const port = Number(process.env.PORT || 4173);
  server.listen(port, host, () => console.log('Estudo Prova ABS em http://' + host + ':' + server.address().port));
}
