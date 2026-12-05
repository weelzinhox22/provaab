import { cases } from './data/cases.js';
import { landmarks, painPath, questions, shuffle, normalize } from './data/study.js';
import { state } from './session.js';
import { bar, bodyFigure, button, esc, heading, icon, link } from './ui.js';

const titles = [
  ['Caminho da Dor', 'Ordene o percurso nociceptivo da periferia ao córtex.', 'order'],
  ['Controle das Comportas', 'Altere aferências e interneurônios e observe a saída medular.', 'gate'],
  ['Detetive da Dor', 'Investigue as pistas antes de propor um mecanismo.', 'detective'],
  ['Mapa dos Dermátomos', 'Encontre referências segmentares no mapa corporal.', 'map'],
  ['Desafio dos Miótomos', 'Associe movimentos a suas raízes principais.', 'movement'],
  ['Monte a RAS', 'Construa fluxos de cuidado para situações diferentes.', 'orders'],
  ['Construtor da CIF', 'Classifique observações nos componentes da funcionalidade.', 'sort'],
  ['Clínica de Contrações', 'Observe a fase do movimento e classifique a ação muscular.', 'movement'],
  ['Corrida Metabólica', 'Compare intensidade, duração e predominância energética.', 'energy'],
  ['Fibras Musculares', 'Relacione os tipos de fibras a propriedades e demandas.', 'sort'],
  ['Linha do Tempo do SUS', 'Ordene marcos históricos e associe cada norma ao seu papel.', 'order'],
  ['Qual Princípio?', 'Associe ações da rede aos princípios e diretrizes do SUS.', 'sort'],
  ['Missão Territorial', 'Explore um bairro e conecte as pessoas aos serviços.', 'territory'],
  ['Jogo da Memória', 'Encontre pares de conceitos e definições.', 'memory'],
  ['Palavras Cruzadas', 'Preencha as palavras usando as pistas de fisioterapia e SUS.', 'crossword'],
  ['Puzzle Anatômico', 'Monte sequências da medula, do neurônio e do sarcômero.', 'orders'],
  ['Desafio de Sobrevivência', 'Você tem três vidas e a dificuldade aumenta a cada rodada.', 'survival'],
  ['Hospital Simulator', 'Analise pistas e decisões em diferentes cenários de reabilitação.', 'hospital'],
  ['Escape Room da Fisioterapia', 'Resolva cada enigma para desbloquear a próxima sala.', 'escape'],
  ['Boss Final', 'Integre pé diabético, amputação, funcionalidade e cuidado no território.', 'boss'],
  ['Modulação Descendente', 'Compare facilitações e inibições na transmissão espinal.', 'descending'],
];

const orders = {
  1: [[painPath, 'Suba da periferia ao córtex. O gânglio dorsal contém o corpo celular da aferência primária, sem sinapse nesse ponto.']],
  6: [
    [['UBS', 'Regulação', 'CER', 'Contrarreferência à UBS'], 'Cenário 1. Mobilidade reduzida na comunidade com necessidade de avaliação especializada.'],
    [['SAMU', 'UPA ou hospital conforme regulação', 'Alta e continuidade pela UBS', 'Atenção domiciliar se elegível'], 'Cenário 2. Um caso fictício já classificado como urgência exige transporte regulado e continuidade após a alta.'],
    [['UBS', 'Articulação com o CRAS', 'Cadastro Único conforme orientação', 'Requerimento no INSS'], 'Cenário 3. Pessoa sem renda regular precisa de orientação sobre o BPC.'],
  ],
  11: [[['8ª Conferência Nacional de Saúde · 1986', 'Constituição Federal · 1988', 'Lei 8.080 · setembro de 1990', 'Lei 8.142 · dezembro de 1990', 'Decreto 7.508 · 2011'], 'Ordene os marcos da Reforma Sanitária à regulamentação das Regiões de Saúde.']],
  16: [
    [['Receptor periférico', 'Raiz dorsal', 'Corno posterior', 'Comissura branca anterior', 'Sistema anterolateral'], 'Medula. Monte a entrada sensitiva e o cruzamento.'],
    [['Dendritos', 'Corpo celular', 'Segmento inicial', 'Axônio', 'Terminal sináptico'], 'Neurônio. Percorra das entradas somatodendríticas até a saída sináptica.'],
    [['Potencial nos túbulos T', 'Liberação de cálcio', 'Troponina', 'Deslocamento da tropomiosina', 'Pontes actina–miosina'], 'Sarcômero. Ordene o acoplamento excitação-contração.'],
  ],
};

const sorts = {
  7: [['Força reduzida', 'Funções'], ['Membro residual', 'Estruturas'], ['Subir escadas', 'Atividades'], ['Voltar ao coral', 'Participação'], ['Rua sem calçada', 'Barreira ambiental'], ['Rede de vizinhos', 'Facilitador ambiental'], ['Preferência por horários matinais', 'Fatores pessoais']],
  10: [['Manutenção da postura com baixa força', 'Tipo I'], ['Alta densidade de mitocôndrias', 'Tipo I'], ['Perfil rápido oxidativo-glicolítico', 'Tipo IIa'], ['Perfil rápido com resistência intermediária', 'Tipo IIa'], ['Potência de curta duração e fadiga rápida', 'Tipo IIx'], ['Isoforma rápida com perfil mais glicolítico', 'Tipo IIx']],
  12: [['Atender toda pessoa com direito ao cuidado', 'Universalidade'], ['Organizar transporte para quem enfrenta maior barreira', 'Equidade'], ['Integrar promoção, prevenção e reabilitação', 'Integralidade'], ['Organizar a rede entre municípios próximos', 'Regionalização'], ['Distribuir competências entre esferas', 'Descentralização'], ['Usuários deliberam no conselho', 'Participação social']],
};

const movements = {
  5: [['Abduzir o ombro', 'C5', 'shoulder'], ['Estender o punho', 'C6', 'elbow'], ['Estender o cotovelo', 'C7', 'elbow'], ['Estender o joelho', 'L3', 'knee'], ['Estender o hálux', 'L5', 'heel'], ['Fazer flexão plantar', 'S1', 'heel']],
  8: [['Quadríceps na descida do agachamento', 'Excêntrica', 'squat down'], ['Flexores do cotovelo ao levantar o halter', 'Concêntrica', 'elbow'], ['Flexores plantares ao elevar o calcanhar', 'Concêntrica', 'heel'], ['Extensores ao iniciar o levantar da cadeira', 'Concêntrica', 'squat'], ['Quadríceps da perna de apoio na descida do degrau', 'Excêntrica', 'knee down'], ['Quadríceps mantendo uma posição sem mudar o ângulo', 'Isométrica', 'still']],
};

const wordClues = [
  ['SENSIBILIZACAO', 0, 5, 'v', 'Aumento da responsividade neural à entrada sensorial.'],
  ['SUS', 0, 5, 'h', 'Sistema público de saúde brasileiro.'],
  ['INSS', 2, 4, 'h', 'Instituto que operacionaliza o requerimento do BPC.'],
  ['INIBICAO', 4, 5, 'h', 'Redução da transmissão no circuito.'],
  ['TIBIA', 6, 4, 'h', 'Osso da perna associado ao nome transtibial.'],
  ['Z', 9, 5, 'h', 'Disco que delimita o sarcômero.'],
  ['ACTINA', 10, 5, 'h', 'Proteína do filamento fino.'],
  ['CIF', 11, 5, 'h', 'Classificação da OMS voltada à funcionalidade.'],
  ['SARCÔMERO', 13, 1, 'h', 'Unidade contrátil entre discos Z.'],
];
const wordGrid = new Map();
wordClues.forEach(([word, row, col, orientation], index) => [...normalize(word).toUpperCase()].forEach((letter, offset) => {
  const r = row + (orientation === 'v' ? offset : 0);
  const c = col + (orientation === 'h' ? offset : 0);
  const key = r + '-' + c;
  if (wordGrid.has(key) && wordGrid.get(key).expected !== letter) throw new Error('Interseção inválida nas palavras cruzadas.');
  wordGrid.set(key, { expected: letter, number: offset === 0 ? (wordGrid.get(key)?.number ? wordGrid.get(key).number + '/' + (index + 1) : index + 1) : wordGrid.get(key)?.number });
}));

const memory = [['Aδ', 'Dor rápida'], ['Fibras C', 'Condução lenta'], ['Tálamo', 'Relé sensorial'], ['Troponina', 'Liga cálcio'], ['Lei 8.142', 'Participação social'], ['CIF', 'Funcionalidade']];
const escapes = [
  ['Sala 1 · Medula', 'Qual feixe sobe após o cruzamento da via típica da dor?', ['Trato espinotalâmico', 'Raiz ventral', 'Nervo medial'], 'Trato espinotalâmico', 'O sistema anterolateral contém o trato espinotalâmico.'],
  ['Sala 2 · Músculo', 'Qual íon permite que troponina altere a posição da tropomiosina?', ['Potássio', 'Cálcio', 'Cloreto'], 'Cálcio', 'O cálcio liberado do retículo liga-se à troponina.'],
  ['Sala 3 · Território', 'Uma ladeira sem acessibilidade impede a ida à UBS. Como classificar na CIF?', ['Estrutura corporal', 'Capacidade intrínseca', 'Barreira ambiental'], 'Barreira ambiental', 'O ambiente externo restringe o desempenho.'],
  ['Sala 4 · Rede', 'O CER devolve o plano e os resultados à unidade de origem. Qual o nome do fluxo?', ['Contrarreferência', 'Vigilância sanitária', 'Triagem muscular'], 'Contrarreferência', 'A devolutiva sustenta a continuidade pela equipe de origem.'],
];
const territory = [
  ['Escadaria', 'Muitos moradores têm mobilidade reduzida. Em dias de chuva o acesso é pior.', 'Mapear trajeto acessível com o território', ['Mapear trajeto acessível com o território', 'Encerrar seguimento', 'Enviar para atendimento de urgência']],
  ['UBS', 'Equipes acompanham usuários com doenças crônicas e conhecem o território.', 'Negociar agenda e cuidado longitudinal', ['Marcar somente no hospital', 'Negociar agenda e cuidado longitudinal', 'Solicitar benefício na UBS']],
  ['CRAS', 'Famílias relatam necessidade de orientação sobre CadÚnico.', 'Articular orientação socioassistencial', ['Indicar cirurgia', 'Definir tipo de prótese', 'Articular orientação socioassistencial']],
  ['Associação', 'A associação oferece encontro semanal e apoio informal.', 'Incluir o recurso no ecomapa', ['Incluir o recurso no ecomapa', 'Registrar como lesão corporal', 'Tratar como ponto de urgência']],
];
const detectives = [
  { id: 3, correct: 'Nociceptivo', detail: 'O trauma local e a dor ao apoio sustentam entrada nociceptiva.', initial: 'Entorse durante treino' },
  { id: 6, correct: 'Neuropático', detail: 'A história e os testes em território L5 sustentam investigação de mecanismo neuropático.', initial: 'Dor que desce para a perna' },
  { id: 4, correct: 'Nociplástico', detail: 'Hipersensibilidade difusa, sono e fadiga são compatíveis com uma hipótese nociplástica no exemplo.', initial: 'Dor difusa e fadiga' },
];
const hospitals = [2, 9, 10, 14, 15];

export function newGame(id) {
  return {
    id, round: 0, points: 0, feedback: '', order: [], pool: orders[id] ? shuffle(orders[id][0][0]) : [],
    ranges: [60, 45, 35, 40], time: 20, intensity: 65, selected: -1, visited: [], lives: 3,
    target: 0, reverse: false, back: false, open: [], matched: [], memory: shuffle(memory.flatMap((pair, index) => pair.map(text => ({ text, index })))),
    puzzle: {}, survival: [0, 1, 2].flatMap(level => shuffle(questions.filter(q => ['choice', 'definition', 'case'].includes(q.type) && q.difficulty === level)).slice(0, 6)).map(item => ({ ...item, options: shuffle(item.options) })),
  };
}

export function arcadeList() {
  return heading('Physio Arcade', 'Pratique anatomia, raciocínio clínico e organização da rede.', 'JOGOS E DESAFIOS') +
    '<div class="study-grid">' + titles.map(([title, text, kind], index) => '<a class="panel module-card orange" href="#jogo/' + (index + 1) + '"><span class="tile">' + icon(kind === 'boss' ? 'trophy' : 'game') + '</span><h3>' + title + '</h3><p>' + text + '</p><span class="text-link">Jogar</span>' + (state.best[index + 1] ? '<small class="muted">Recorde: ' + state.best[index + 1] + ' pts</small>' : '') + '</a>').join('') + '</div>';
}

const options = items => '<div class="options">' + items.map(item => button(item, 'game-choice', item, 'option')).join('') + '</div>';
const slide = (label, group, index, value, max = 100) => '<label class="slider-label"><span>' + label + ' <output data-range-value="' + group + '-' + index + '">' + value + '</output></span><input type="range" aria-label="' + esc(label) + '" min="0" max="' + max + '" value="' + value + '" data-range="' + group + '" data-index="' + index + '"></label>';
const findings = ['Anamnese', 'Exame', 'Testes'];
const movementFigure = type => '<div class="movement"><svg viewBox="0 0 240 155" class="' + type + '" role="img" aria-label="Animação esquemática do movimento"><path d="M24 141h187" class="floor"/><g class="torso"><circle cx="118" cy="29" r="13"/><path d="M118 42v43"/><g class="arm"><path d="m117 51-25 19 25 13"/><circle cx="117" cy="83" r="4"/></g></g><g class="legs"><path d="m118 84-18 25 11 29H98m20-54 15 27 4 27h17"/></g></svg></div>';

export function dynamics(game) {
  if (game.id === 9) {
    const raw = [Math.max(2, game.intensity * Math.exp(-game.time / 15)), 3 + game.intensity * 0.65 * Math.exp(-((game.time - 36) ** 2) / 1700), 8 + game.time * .58 + (100 - game.intensity) * .42];
    const sum = raw.reduce((a, b) => a + b, 0);
    const first = Math.round(raw[0] / sum * 100);
    const second = Math.round(raw[1] / sum * 100);
    return [['ATP-CP', first], ['Glicólise', second], ['Via oxidativa', 100 - first - second]];
  }
  const [a, delta, c, inh] = game.ranges;
  const value = game.id === 21 ? delta * .64 + c * .22 + a * .42 - inh * .54 : delta * .58 + c * .55 - a * .27 - inh * .33;
  return [['Saída nociceptiva', Math.max(0, Math.min(100, Math.round(value)))]];
}

export function gameGraph(game) {
  return dynamics(game).map(([name, value]) => '<div class="topic"><span>' + name + '</span><strong>' + value + '%</strong></div>' + bar(value, name)).join('');
}

function gameBoard(game, kind) {
  const id = game.id;
  if (game.finished) return '<div class="notice success"><strong>Desafio concluído</strong><p>' + game.points + ' pontos nesta sessão.</p></div>';
  if (kind === 'order' || kind === 'orders') return '<p>' + esc(orders[id][game.round][1]) + '</p><div class="options">' + game.pool.map((item, index) => '<button type="button" class="option" draggable="true" data-drag="' + index + '" data-action="game-order" data-value="' + index + '"' + (game.order.includes(item) ? ' disabled' : '') + '>' + esc(item) + '</button>').join('') + '</div><div class="drop-area" data-drop><p>Toque nas peças ou arraste para a sequência.</p><ol class="tag-list">' + game.order.map(item => '<li>' + esc(item) + '</li>').join('') + '</ol></div><div class="actions">' + button('Conferir ordem', 'game-check', '', 'button primary') + button('Limpar ordem', 'game-clear', '', 'button secondary') + '</div>';
  if (['gate', 'descending', 'energy'].includes(kind)) {
    const sliders = kind === 'energy' ? slide('Intensidade relativa', 'intensity', 0, game.intensity) + slide('Duração (s)', 'time', 0, game.time, 180) : (kind === 'gate' ? ['Fibras Aβ', 'Fibras Aδ', 'Fibras C', 'Interneurônio inibitório'] : ['Facilitação descendente', 'Entrada periférica', 'Atividade de projeção', 'Inibição descendente']).map((label, index) => slide(label, 'ranges', index, game.ranges[index])).join('');
    return '<div class="reading-grid"><div>' + sliders + '</div><div><p class="muted">Modelo didático. Os valores representam contribuições relativas no simulador.</p><div id="game-graph">' + gameGraph(game) + '</div></div></div>' + (kind === 'energy' ? '<p>Qual via predomina nas condições atuais?</p>' + options(['ATP-CP', 'Glicólise', 'Via oxidativa']) : '<p>Reduza a saída abaixo de 25% e compare com uma configuração alta.</p>' + button('Registrar teste', 'game-check', '', 'button primary'));
  }
  if (kind === 'map') {
    const target = landmarks[game.target % landmarks.length];
    const points = landmarks.map(([root, region, x, y, back], index) => Boolean(back) === game.back ? '<g class="map-point" role="button" tabindex="0" aria-label="' + region + '" data-action="game-choice" data-value="' + esc(root) + '"><circle cx="' + x + '" cy="' + y + '" r="5"/><title>' + region + '</title></g>' : '').join('');
    return '<div class="actions">' + button(game.reverse ? 'Modo: identificar a raiz' : 'Modo: localizar no corpo', 'game-reverse', '', 'button secondary') + (!game.reverse ? button(game.back ? 'Ver frente' : 'Ver costas', 'game-back', '', 'button secondary') : '') + '</div><p>' + (game.reverse ? 'Qual raiz é a referência para ' + target[1].toLowerCase() + '?' : 'Selecione a referência de ' + target[0] + '. O ponto pode estar na outra vista.') + '</p>' + bodyFigure(game.reverse ? { x: target[2], y: target[3], back: target[4] } : { back: game.back }, game.reverse ? '' : points) + (game.reverse ? options([target[0], ...landmarks.filter(row => row[0] !== target[0]).slice(3, 6).map(row => row[0])].sort()) : '');
  }
  if (kind === 'sort' || kind === 'movement') {
    const list = sorts[id] || movements[id];
    const [prompt, , motion] = list[game.round];
    return (motion ? movementFigure(motion) : '') + '<h2>' + esc(prompt) + '</h2>' + options([...new Set(list.map(([, answer]) => answer))]);
  }
  if (kind === 'detective' || kind === 'hospital') {
    const example = kind === 'detective' ? detectives[game.round] : { id: hospitals[game.round] };
    const item = cases.find(entry => entry.id === example.id);
    return '<h2>' + esc(example.initial || item.title) + '</h2><p>' + esc(item.intro) + '</p><div class="actions">' + findings.map((finding, index) => button(finding, 'game-visit', index, 'pill' + (game.visited.includes(index) ? ' selected' : ''))).join('') + '</div>' +
      game.visited.map(index => '<p><strong>' + findings[index] + '</strong> ' + esc([item.history, item.exam, item.tests][index]) + '</p>').join('') +
      (game.visited.length === 3 ? (kind === 'hospital' ? '<p>' + esc(item.prompt) + '</p>' + options(item.options) : options(['Nociceptivo', 'Neuropático', 'Nociplástico'])) : '<p class="muted">Abra as três pistas para decidir.</p>');
  }
  if (kind === 'territory') {
    const node = territory[game.selected];
    return '<div class="territory-map">' + territory.map(([name], index) => button(name + (game.visited.includes(index) ? ' ✓' : ''), 'game-visit', index, 'pin pin-' + index, ['activity', 'heart', 'network', 'home'][index])).join('') + '</div>' + (node ? '<h2>' + node[0] + '</h2><p>' + node[1] + '</p>' + options(node[3]) : '<p>Selecione um local no mapa do bairro.</p>');
  }
  if (kind === 'memory') return '<div class="memory-grid">' + game.memory.map(({ text }, index) => {
    const open = game.open.includes(index) || game.matched.includes(index);
    return '<button class="memory-card' + (open ? ' turned' : '') + '" type="button" data-action="game-memory" data-value="' + index + '" aria-label="' + esc(open ? text : 'Carta ' + (index + 1)) + '"' + (game.matched.includes(index) ? ' disabled' : '') + '>' + (open ? esc(text) : icon('layers', 24)) + '</button>';
  }).join('') + '</div>' + (game.open.length === 2 ? button('Virar cartas novamente', 'game-clear', '', 'button secondary') : '');
  if (kind === 'crossword') {
    const grid = Array.from({ length: 14 * 13 }, (_, index) => {
      const key = Math.floor(index / 13) + '-' + index % 13;
      const cell = wordGrid.get(key);
      return cell ? '<label class="cross-cell">' + (cell.number ? '<span>' + cell.number + '</span>' : '') + '<input data-cross="' + key + '" maxlength="1" autocapitalize="characters" autocomplete="off" aria-label="Linha ' + (Math.floor(index / 13) + 1) + ', coluna ' + (index % 13 + 1) + '" value="' + esc(game.puzzle[key] || '') + '"></label>' : '<span aria-hidden="true"></span>';
    }).join('');
    return '<div class="reading-grid"><div class="crossword">' + grid + '</div><ol>' + wordClues.map(([, , , direction, clue]) => '<li><strong>' + (direction === 'v' ? 'Vertical' : 'Horizontal') + '</strong> ' + clue + '</li>').join('') + '</ol></div>' + button('Conferir palavras', 'game-check', '', 'button primary');
  }
  if (kind === 'survival') {
    const q = game.survival[game.round];
    return '<p class="eyebrow">' + game.lives + ' vidas · Rodada ' + (game.round + 1) + '</p><h2>' + esc(q.prompt) + '</h2>' + options(q.options);
  }
  if (kind === 'escape') {
    const [title, prompt, choices] = escapes[game.round];
    return '<p class="eyebrow">' + title + '</p><h2>' + prompt + '</h2>' + options(choices);
  }
  return '<h2>Retorno à comunidade</h2><p>Raimundo, 76 anos, precisa retomar a mobilidade após amputação. Analise a função, a rede e as barreiras à participação.</p>' + link('Iniciar caso integrado', 'caso/25', 'button primary');
}

export function arcadeGame(game) {
  const [title, description, kind] = titles[game.id - 1];
  return '<div class="breadcrumbs">' + link('Physio Arcade', 'arcade', 'text-link') + '</div>' + heading(title, description, 'PHYSIO ARCADE') +
    '<section class="panel padded focus-panel"><div class="section-head compact"><span class="pill selected">' + game.points + ' pontos</span><span class="muted">Recorde: ' + (state.best[game.id] || 0) + '</span></div>' +
    gameBoard(game, kind) + (game.feedback ? '<div class="notice" role="status">' + esc(game.feedback) + '</div>' : '') +
    '<div class="actions spaced">' + button('Reiniciar desafio', 'game-reset', '', 'button secondary') + '</div></section>';
}

export function play(game, action, value) {
  const id = game.id;
  const kind = titles[id - 1][2];
  const before = game.points;
  const correct = message => {
    game.points += 10;
    game.feedback = message || 'Correto.';
  };
  const advance = length => {
    game.round++;
    game.finished = game.round >= length;
    game.visited = [];
  };
  if (game.finished) return 0;
  if (action === 'game-order') {
    const piece = game.pool[Number(value)];
    if (piece && !game.order.includes(piece)) game.order.push(piece);
  } else if (action === 'game-clear') {
    game.order = [];
    game.open = [];
    game.feedback = '';
  } else if (action === 'game-back') {
    game.back = !game.back;
  } else if (action === 'game-reverse') {
    game.reverse = !game.reverse;
  } else if (action === 'game-visit') {
    game.selected = Number(value);
    if (kind !== 'territory' && !game.visited.includes(game.selected)) game.visited.push(game.selected);
  } else if (action === 'game-memory' && game.open.length < 2 && !game.open.includes(Number(value)) && !game.matched.includes(Number(value))) {
    game.open.push(Number(value));
    if (game.open.length === 2 && game.memory[game.open[0]].index === game.memory[game.open[1]].index) {
      game.matched.push(...game.open);
      game.open = [];
      correct('Par encontrado.');
      game.finished = game.matched.length === game.memory.length;
    } else if (game.open.length === 2) game.feedback = 'As cartas não formam um par.';
  } else if (action === 'game-check') {
    if (orders[id]) {
      if (game.order.join('|') === orders[id][game.round][0].join('|')) {
        correct('Sequência correta.');
        advance(orders[id].length);
        if (!game.finished) game.pool = shuffle(orders[id][game.round][0]);
        game.order = [];
      } else game.feedback = 'Compare a sequência e preencha todas as etapas.';
    } else if (kind === 'crossword') {
      const errors = [...wordGrid].filter(([key, { expected }]) => normalize(game.puzzle[key] || '').toUpperCase() !== expected).length;
      if (!errors) {
        correct('Todas as letras conferem.');
        game.finished = true;
      } else game.feedback = 'Faltam corrigir ou preencher ' + errors + ' casas.';
    } else {
      const value = dynamics(game)[0][1];
      if (value < 25 && !game.low || value > 45 && !game.high) {
        if (value < 25) game.low = true;
        if (value > 45) game.high = true;
        correct('Configuração registrada: ' + value + '% de saída.');
        game.finished = game.low && game.high;
      } else game.feedback = 'Compare uma saída abaixo de 25% com outra acima de 45%.';
    }
  } else if (action === 'game-choice') {
    if (kind === 'map') {
      const [root, region] = landmarks[game.target];
      if (value === root) {
        correct(root + ' é uma referência para ' + region.toLowerCase() + '.');
        game.target++;
        game.finished = game.target >= landmarks.length;
      } else game.feedback = 'Compare as regiões vizinhas e considere a sobreposição entre mapas.';
    } else if (kind === 'energy') {
      const values = dynamics(game);
      const maximum = Math.max(...values.map(([, amount]) => amount));
      const key = game.intensity + '/' + game.time;
      game.energy ??= [];
      if (values.some(([name, amount]) => name === value && amount === maximum) && !game.energy.includes(key)) {
        game.energy.push(key);
        correct('Predominância registrada. Todas as vias contribuem.');
        game.finished = game.energy.length >= 3;
      } else game.feedback = 'Compare as três barras ou ajuste a duração e a intensidade para outro cenário.';
    } else if (kind === 'territory') {
      const node = territory[game.selected];
      if (value === node[2] && !game.visited.includes(game.selected)) {
        game.visited.push(game.selected);
        correct('Ação registrada no mapa.');
        game.finished = game.visited.length === territory.length;
      } else game.feedback = 'Revise o papel do local ou explore outra parada.';
    } else if (kind === 'survival') {
      const q = game.survival[game.round];
      if (value === q.correct) correct(q.explanation);
      else {
        game.lives--;
        game.feedback = q.explanation;
      }
      advance(game.survival.length);
      if (!game.lives) game.finished = true;
    } else {
      let expected;
      let detail;
      let length;
      if (kind === 'detective') {
        ({ correct: expected, detail } = detectives[game.round]);
        length = detectives.length;
      } else if (kind === 'hospital') {
        const item = cases[hospitals[game.round] - 1];
        expected = item.correct;
        detail = item.explanation;
        length = hospitals.length;
      } else if (kind === 'escape') {
        [, , , expected, detail] = escapes[game.round];
        length = escapes.length;
      } else {
        const list = sorts[id] || movements[id];
        expected = list[game.round][1];
        detail = kind === 'movement' && id === 5 ? 'Considere a raiz de referência e a contribuição de segmentos vizinhos.' : 'Classificação esperada: ' + expected + '.';
        length = list.length;
      }
      if (expected === value) {
        correct(detail);
        advance(length);
      } else game.feedback = 'Revise as pistas. ' + (kind === 'escape' ? 'A próxima sala ainda está fechada.' : detail);
    }
  }
  return game.points - before;
}

export const gameExists = id => Boolean(titles[id - 1]);
export const gameName = id => titles[id - 1][0];
