# Estudo Prova ABS

PWA mobile-first em português para preparar provas de Fisioterapia, raciocínio clínico e SUS. O projeto roda localmente com Node.js 22 ou mais recente. A interface usa HTML, CSS, módulos JavaScript e diagramas SVG. As preferências e o progresso são gravados no navegador.

## Executar

```powershell
npm.cmd start
```

Abra [Estudo Prova ABS](http://127.0.0.1:4173/). Para editar com reinício automático do servidor, use `npm.cmd run dev`. Em macOS e Linux, use `npm` no lugar de `npm.cmd`. O projeto não exige instalação de dependências.

## Instalar e estudar offline

1. Abra o aplicativo com conexão e aguarde a confirmação em **Configurações** de que o material está disponível offline.
2. Use o comando de instalação do navegador. No iPhone, abra o endereço em Safari e use **Compartilhar → Adicionar à Tela de Início**.
3. Uma vez preparado, o material, os simulados, os casos, os jogos e a correção discursiva por rubrica funcionam offline. O Groq e os links das referências dependem de conexão. O ditado depende dos recursos e permissões do navegador.

O endereço padrão é local ao computador que executa o Node. Para acesso por outro aparelho, sirva a aplicação por um endereço HTTPS acessível desse dispositivo. `HOST` e `PORT` estão documentados em `.env.example`. O servidor de exemplo é de uso pessoal. Proteja a rota do tutor com controle de acesso se disponibilizar o endereço fora do seu ambiente privado.

## Tutor Groq

A chave é lida pelo servidor no arquivo `.env`, que é ignorado pelo Git. O navegador envia a pergunta e trechos relevantes da apostila para `POST /api/tutor`. O servidor chama a API do Groq com o modelo configurado em `GROQ_MODEL`, cujo padrão é `openai/gpt-oss-20b`. Em **Conversar com Tutor**, a resposta é uma explicação direta. Em **Modo professora**, o tutor avalia a resposta enviada e vincula acertos e correções aos trechos que o estudante escreveu. **Avaliar offline** compara a resposta da pergunta-base com uma rubrica aproximada.

## Deploy na Vercel

Importe o repositório com a raiz do projeto e adicione `GROQ_API_KEY` em **Settings → Environment Variables** para **Production**. O arquivo `vercel.json` executa `npm run build` e serve a interface estática de `dist/`, incluindo o service worker versionado. As funções Node em `api/` atendem `/api/status` e `/api/tutor`. Após configurar a variável, um novo deploy a aplica. A rota `/api/status` informa se há uma chave configurada sem revelar seu valor.

## Conteúdo e verificação

- `public/PhysioStudy_Apostila.md` é a fonte dos 15 capítulos principais, com unidades, casos integrados, revisão e referências. O PDF pode ser aberto na mesma trilha.
- `public/data/curriculum.js` concentra os 24 módulos complementares, seus conceitos, perguntas orais e referências.
- `public/data/cases.js` contém 25 casos fictícios, com 11 etapas cada, e o roteiro integrado sobre pé diabético e amputação.
- `public/data/study.js` concentra o banco de 400 questões, 360 flashcards e as regras de seleção e correção. A apostila contribui com o simulado de 20 questões e 48 cartões de perguntas discursivas.
- `public/arcade.js` contém 20 jogos do briefing e um laboratório adicional de modulação.
- `npm.cmd run build` verifica os módulos JavaScript, o manifesto e o inventário do cache offline e gera a saída estática em `dist/`.
- `npm.cmd test` valida catálogo, filtros, gabaritos, repetição espaçada, jogos e integração HTTP. O teste HTTP requer acesso ao loopback.

Os casos e as simulações são material de estudo. Os modelos de fibras, comportas e energia usam valores ilustrativos. Respostas discursivas locais comparam conceitos-chave e podem deixar de reconhecer respostas válidas.

## Checklist de implementação

- [x] Interface mobile-first, tema claro/escuro, navegação inferior e painel com XP, sequência, contagem regressiva e modo intensivo.
- [x] Manifesto PWA, ícones e cache versionado com conteúdo e jogos locais.
- [x] 24 módulos com modos de leitura, conceitos expansíveis, revisão, aplicação, avaliação, referências e recursos visuais.
- [x] Apostila completa em 15 capítulos interativos, PDF offline, retomada de leitura e simulado integrador.
- [x] 25 casos fictícios com progressão, reavaliação de decisões e gabarito comentado.
- [x] Simulados por assunto e integrados, prova com cronômetro, treinamento, notas e caderno de erros.
- [x] Tutor Groq no servidor, modo professora, rubrica local e ditado quando disponível.
- [x] Flashcards com revisão espaçada, cartões próprios e favoritos.
- [x] Arcade, mapas de conexão, roteiros de revisão e conquistas.
- [ ] Validar a instalação e o ditado em um iPhone físico. O ambiente de desenvolvimento é Windows.
- [ ] Submeter a cobertura acadêmica à revisão docente. O banco combina questões de conceitos com questões discursivas, anatômicas e casos; parte das explicações de alternativas é resumida.
