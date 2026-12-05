export const areas = [
  { id: 'dolor', name: 'Dor e nocicepção', icon: 'spark', color: 'violet' },
  { id: 'neuro', name: 'Neurofisiologia', icon: 'brain', color: 'blue' },
  { id: 'muscle', name: 'Fisiologia muscular', icon: 'activity', color: 'orange' },
  { id: 'sus', name: 'SUS e saúde coletiva', icon: 'network', color: 'green' },
  { id: 'clinic', name: 'Raciocínio clínico', icon: 'heart', color: 'pink' },
];

const source = {
  iasp: ['IASP · Terminologia de dor', 'https://www.iasp-pain.org/resources/terminology/'],
  neuro: ['OpenStax · Anatomy and Physiology 2e: tecido nervoso', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-3-the-function-of-nervous-tissue'],
  motor: ['OpenStax · Anatomy and Physiology 2e: resposta motora', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/14-3-motor-responses'],
  sensory: ['OpenStax · Anatomy and Physiology 2e: percepção sensorial', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception'],
  woolf: ['Woolf · Central sensitization: implications for diagnosis and treatment of pain', 'https://pubmed.ncbi.nlm.nih.gov/20961685/'],
  gate: ['Melzack e Wall · Pain mechanisms: a new theory', 'https://pubmed.ncbi.nlm.nih.gov/5320816/'],
  muscle: ['OpenStax · Anatomy and Physiology 2e: contração muscular', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/10-3-muscle-fiber-contraction-and-relaxation'],
  fibers: ['OpenStax · Anatomy and Physiology 2e: tipos de fibras', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/10-5-types-of-muscle-fibers'],
  cif: ['OMS · Classificação Internacional de Funcionalidade', 'https://www.who.int/classifications/international-classification-of-functioning-disability-and-health'],
  cf: ['Planalto · Constituição Federal, arts. 196–200', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art196'],
  sus: ['Planalto · Lei 8.080/1990', 'https://www.planalto.gov.br/ccivil_03/leis/l8080.htm'],
  social: ['Planalto · Lei 8.142/1990', 'https://www.planalto.gov.br/ccivil_03/leis/l8142.htm'],
  decreto: ['Planalto · Decreto 7.508/2011', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/decreto/d7508.htm'],
  pnas: ['Ministério da Saúde · Política Nacional de Atenção Básica', 'https://bvsms.saude.gov.br/bvs/saudelegis/gm/2017/prt2436_22_09_2017.html'],
  ras: ['Ministério da Saúde · Portaria de Consolidação nº 3/2017, Anexo I', 'https://bvsms.saude.gov.br/bvs/saudelegis/gm/2017/prc0003_03_10_2017.html'],
  bpc: ['MDS · Benefício de Prestação Continuada', 'https://www.gov.br/mds/pt-br/acoes-e-programas/beneficio-de-prestacao-continuada-bpc'],
  foot: ['Ministério da Saúde · Manual do Pé Diabético', 'https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais/2016/manual-do-pe-diabetico.pdf/view'],
  amput: ['Ministério da Saúde · Diretrizes de Atenção à Pessoa Amputada', 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-pessoa-com-deficiencia/publicacoes/diretrizes-de-atencao-a-pessoa-amputada.pdf/view'],
  aged: ['Ministério da Saúde · Guia de atenção à reabilitação da pessoa idosa', 'https://bvsms.saude.gov.br/bvs/publicacoes/guia_atencao_reabilitacao_pessoa_idosa.pdf'],
};

const material = `
1|dolor|Nocicepção|Do estímulo ao sinal nervoso|iasp,neuro
Uma lesão, um estímulo e uma experiência de dor são coisas diferentes. Estude onde cada etapa ocorre e como as fibras mudam a qualidade temporal do sinal.
Em uma pancada fictícia, explique por que o sinal imediato e o desconforto tardio podem coexistir.
Qual a diferença entre nocicepção e dor?|Nocicepção,processamento,experiência|Nocicepção é a codificação neural de estímulos nocivos. Dor é uma experiência sensorial e emocional pessoal. As duas podem coexistir e também dissociar-se.
Transdução|Conversão de energia mecânica, térmica ou química em sinal elétrico na terminação.
Nociceptor|Receptor sensorial de alto limiar capaz de codificar estímulo nocivo, geralmente em terminação nervosa livre.
Despolarização|A membrana torna-se menos negativa; a corrente geradora pode levar ao disparo.
Potencial de ação|Sinal propagado pelo axônio após alcançar o limiar de disparo.
Transmissão|Condução do sinal aferente e transferência sináptica até circuitos centrais.
Modulação|Alteração da eficácia do sinal por mecanismos periféricos, espinais e supraespinais.
Percepção|Experiência consciente que envolve processamento sensorial, afetivo e contextual.
Fibras Aδ|Fibras finamente mielinizadas associadas frequentemente à dor rápida mais localizada.
Fibras C|Fibras amielínicas, lentas, frequentemente ligadas à dor tardia e difusa.
Fibras Aβ|Aferentes mielinizadas de condução rápida, tipicamente ligadas ao tato de baixo limiar.
Fibras Aα|Incluem aferentes proprioceptivas de grande diâmetro e axônios motores alfa.
Mediadores inflamatórios|Prostaglandinas, bradicinina, histamina e citocinas alteram ou ativam terminais e podem reduzir o limiar.
Sinapse nociceptiva|Glutamato atua em receptores como AMPA e NMDA; substância P pode contribuir para sinalização prolongada.
#
2|neuro|Vias ascendentes da dor|Da medula ao córtex|neuro,sensory
Acompanhe o percurso no sistema anterolateral e diferencie localização, integração e resposta afetiva.
Em um corte esquemático da medula, localize a entrada da aferência, a primeira sinapse central e o cruzamento.
Onde o segundo neurônio cruza?|corno posterior,comissura,trajeto|O corpo celular está no corno posterior. Seus axônios podem cruzar pela comissura branca anterior, em níveis próximos à entrada, e subir contralateralmente no sistema anterolateral.
Primeiro neurônio|Aferente primário com corpo celular no gânglio da raiz dorsal.
Raiz posterior|Trajeto de entrada dos axônios sensitivos na medula.
Corno posterior|Substância cinzenta onde aferentes se conectam a interneurônios e neurônios de projeção.
Comissura branca anterior|Referência anatômica de cruzamento de muitas fibras do sistema anterolateral.
Trato espinotalâmico|Via do sistema anterolateral que conduz informação ao tálamo.
Terceiro neurônio|No esquema clássico, parte do tálamo e projeta para regiões corticais.
Córtex somatossensorial|Contribui para localização e discriminação espacial dos estímulos.
Ínsula e cingulado anterior|Contribuem para integração interoceptiva, saliência e dimensões afetivas.
Lâmina I|Camada marginal superficial com neurônios de projeção e entrada nociceptiva.
Lâmina II|Substância gelatinosa, rica em interneurônios envolvidos na integração da aferência nociceptiva.
Lâminas III e IV|Recebem sobretudo informação mecanossensorial de baixo limiar.
Lâmina V e WDR|Neurônios de ampla faixa dinâmica respondem a estímulos de intensidades variadas e integram entradas.
Lâminas VI a X|VI integra aferência profunda; VII é intermediária; VIII e IX se relacionam a circuitos motores; X circunda o canal central.
#
3|dolor|Modulação descendente|O cérebro ajusta a transmissão|iasp,neuro
Circuitos do tronco encefálico alteram a transmissão medular em sentidos inibitórios e facilitatórios.
Compare duas pessoas fictícias com a mesma carga física e contextos diferentes de sono, ameaça percebida e expectativas.
Por que modulação descendente pode aumentar a dor?|facilitação,corno posterior,receptores|Vias descendentes podem facilitar ou inibir a transmissão no corno posterior. O efeito depende do circuito, do receptor e do estado do sistema.
PAG|Substância cinzenta periaquedutal que integra sinais de regiões superiores e participa do controle descendente.
RVM|Medula rostroventromedial, elo de projeções do tronco para circuitos espinais, com efeitos bidirecionais.
Locus coeruleus|Fonte de projeções noradrenérgicas que podem modular a transmissão espinal.
Serotonina|Pode facilitar ou inibir conforme subtipo receptor e circuito.
Noradrenalina|Em circuitos espinais, pode reduzir a transmissão via receptores alfa-2.
GABA|Mediador inibitório importante em interneurônios espinais.
Glicina|Neurotransmissor inibitório abundante na medula.
Endorfinas e encefalinas|Peptídeos opioides endógenos que atuam em receptores opioides na modulação.
Inibição pré-sináptica|Reduz liberação de transmissores por um terminal aferente.
Facilitação descendente|Aumenta a responsividade do circuito espinal à entrada nociceptiva.
Exercício e analgesia|Hipoalgesia induzida por exercício pode ocorrer; magnitude e duração variam individualmente.
Modulação condicionada da dor|Paradigma experimental em que um estímulo doloroso condicionante altera a resposta a outro.
Contexto|Sono, estresse, emoções e expectativas podem influenciar dor via múltiplos mecanismos.
#
4|dolor|Teoria das comportas|Tato, interneurônios e modulação|gate,iasp
O modelo de Melzack e Wall ajuda a explicar como aferências e controle descendente mudam a saída do corno posterior.
Por que tocar o local de uma pancada pode alterar a experiência por pouco tempo?
Como o TENS convencional se relaciona à comporta?|Aβ,tato,interneurônio|É um modelo didático para a influência de aferentes de baixo limiar e circuitos inibitórios espinais. O efeito clínico do TENS varia e envolve outros mecanismos.
Melzack e Wall|Apresentaram a teoria das comportas em 1965, incorporando interação entre aferências e modulação central.
Aferência tátil|Ativação de Aβ pode recrutar circuitos que reduzem transmissão nociceptiva em determinados contextos.
Entrada Aδ e C|Aferentes de pequeno diâmetro capazes de excitar circuitos nociceptivos.
Interneurônio inibitório|Célula intermediária que pode reduzir a atividade de aferentes ou neurônios de projeção.
Substância gelatinosa|Região superficial do corno posterior, correspondente à lâmina II.
Neurônio de projeção|Envia a saída integrada da medula para outras regiões.
Abertura relativa|Maior saída de projeção num esquema de balanço entre excitação e inibição.
Fechamento relativo|Menor saída de projeção no esquema didático.
Toque após pancada|O estímulo tátil pode modular o sinal; alívio transitório não comprova reparo tecidual.
TENS convencional|Estimulação sensorial elétrica, frequentemente discutida com base no recrutamento de aferentes de baixo limiar.
Controle supraspinal|Influências descendentes também participam da integração medular.
Limites do modelo|Uma comporta literal e binária não representa a complexidade dos circuitos nem mede dor subjetiva.
Alodinia tátil|Em alguns estados patológicos, entradas normalmente inócuas podem contribuir para dor.
#
5|dolor|Sensibilização periférica e central|Quando a resposta é amplificada|iasp,woolf
Compare adaptações nos nociceptores periféricos e no processamento central. Descreva o achado antes de propor um mecanismo.
Separe sensibilidade ao redor de uma entorse fictícia de hipersensibilidade que se estende para fora da área lesionada.
Qual a diferença entre hiperalgesia primária e secundária?|lesão,fora,periférica|A primária ocorre na área lesada e pode envolver mudanças periféricas e centrais. A secundária ocorre em tecido adjacente ou distante sem lesão local e sugere amplificação central.
Sensibilização periférica|Aumento de responsividade e redução do limiar de nociceptores periféricos.
Sensibilização central|Aumento de responsividade de neurônios nociceptivos centrais a entradas normais ou sub-limiares.
Alodinia|Dor diante de estímulo que normalmente não provocaria dor.
Hiperalgesia|Aumento da dor diante de estímulo normalmente doloroso.
Hipoalgesia|Resposta dolorosa menor a estímulo normalmente doloroso.
Parestesia|Sensação anormal espontânea ou evocada, como formigamento.
Disestesia|Sensação anormal desagradável, espontânea ou evocada.
Hiperestesia|Aumento de sensibilidade à estimulação.
Hipoestesia|Diminuição da sensibilidade à estimulação.
Wind-up|Aumento dependente da frequência na resposta de alguns neurônios espinais a estímulos repetidos.
Somação temporal da dor|Aumento psicofísico da dor percebida ao repetir estímulos equivalentes.
NMDA|Receptor envolvido em mecanismos de facilitação dependentes da atividade.
Dor persistente|Duração e intensidade isoladas não demonstram mecanismo central.
#
6|dolor|Tipos de dor|Mecanismos e pistas clínicas|iasp
Classifique mecanismos com base em história, exame e distribuição. A duração descreve outra dimensão.
Compare uma entorse recente, uma neuropatia distal documentada e uma apresentação de hipersensibilidade difusa.
Por que queimação não basta para classificar dor neuropática?|lesão,somatossensorial,distribuição|A hipótese exige lesão ou doença do sistema somatossensorial plausível e distribuição neuroanatômica coerente. Descritores e rastreios ajudam, mas devem ser integrados à história e ao exame.
Dor nociceptiva|Relaciona-se à ativação de nociceptores por dano real ou ameaçado em tecido não neural.
Dor neuropática|Causada por lesão ou doença do sistema somatossensorial.
Dor nociplástica|Relacionada a nocicepção alterada sem evidência clara de dano ou doença neural que explique o quadro.
Dor somática superficial|Origina-se em estruturas como pele e tecido superficial; pode ser localizada.
Dor somática profunda|Relaciona-se a músculos, articulações e outras estruturas profundas.
Dor visceral|Origem em órgãos internos, frequentemente com localização difícil.
Dor referida|Sentida em local diferente da fonte atribuída, por exemplo por convergência sensorial.
Dor irradiada|Descrição do espalhamento da dor, sem definir isoladamente mecanismo ou causa.
DN4|Ferramenta de rastreio que reúne descritores e achados sensitivos.
Dor do membro fantasma|Experiência dolorosa percebida em parte do corpo ausente.
Mecanismos mistos|Mais de um mecanismo pode contribuir para a mesma experiência.
Escala numérica|Quantifica intensidade percebida, sem identificar mecanismo.
Modelo biopsicossocial|Integra dimensões biológicas, psicológicas e sociais na experiência e no impacto da dor.
#
7|neuro|Sistema nervoso e neurônios motores|Aferência, eferência e movimento|neuro,motor
Localize o trajeto entre o córtex e o músculo e interprete padrões motores em conjunto.
Compare hemiparesia central com fraqueza focal após lesão de nervo periférico.
Como diferenciar sinais motores superiores e inferiores?|reflexos,tônus,atrofia|Hiperreflexia, clônus e Babinski sugerem vias motoras superiores. Hiporreflexia, fasciculações e atrofia por desnervação apontam para comprometimento inferior. O momento e o padrão do exame importam.
SNC|Encéfalo e medula espinal.
SNP|Nervos e gânglios fora do sistema nervoso central.
Aferente|Conduz informação sensorial da periferia ao SNC.
Eferente somático|Conduz comando motor para músculo esquelético.
Interneurônio|Integra sinais entre outros neurônios e participa de circuitos locais.
Mielina|Isolamento axonal que favorece condução saltatória.
Unidade motora|Um neurônio motor alfa e todas as fibras musculares que inerva.
Junção neuromuscular|Sinapse colinérgica entre neurônio motor e fibra muscular.
Neurônio motor superior|Projeções de centros motores que controlam circuitos inferiores; grande parte do corticoespinal lateral cruza nas pirâmides.
Corticoespinal anterior|Componente com participação no controle axial, com projeções frequentemente bilaterais.
Neurônio motor inferior|Célula no corno anterior ou núcleo motor do tronco cujo axônio inerva músculo.
Arco reflexo|Integra receptor, aferente, circuito central, eferente e efetor.
Polineuropatia diabética|Pode envolver fibras sensitivas, motoras e autonômicas; não é lesão motora pura.
#
8|neuro|Miótomos e dermátomos|Raízes, sensibilidade e reflexos|sensory,motor
Teste a hipótese de localização com força, sensibilidade e reflexos. Os mapas representam aproximações com sobreposição.
Compare perda sensitiva no dorso do pé e fraqueza de extensão do hálux com um déficit restrito a um nervo periférico.
O que sustenta a hipótese de lesão radicular?|miótomo,dermátomo,reflexo|Achados concordantes em miótomo, dermátomo e reflexo ganham valor em conjunto. A maioria dos movimentos recebe contribuição de várias raízes.
Metâmero|Unidade segmentar relacionada a um nível medular, com distribuições sensitiva e motora.
C5|Referências: abdução do ombro ou flexão do cotovelo e região lateral do braço.
C6|Extensão do punho e referência sensitiva no polegar; bicipital e braquiorradial envolvem C5–C6.
C7|Extensão do cotovelo e dedo médio; reflexo tricipital predominantemente C7.
C8|Flexão dos dedos e referência sensitiva no dedo mínimo.
T1|Abdução dos dedos e referência sensitiva no antebraço medial.
T4 e T10|Referências esquemáticas: linha mamilar para T4 e umbilical para T10.
L1 e L2|Região inguinal e face anterior da coxa, respectivamente; flexão do quadril com contribuição de L2.
L3|Extensão do joelho e região medial do joelho. Reflexo patelar envolve L2–L4.
L4|Dorsiflexão com contribuição de L4, sensibilidade medial da perna e maléolo medial, contribuição patelar.
L5|Extensão do hálux e sensibilidade no dorso do pé junto ao hálux.
S1|Flexão plantar, borda lateral do pé e contribuição principal ao reflexo aquileu.
S2|Face posterior da coxa e contribuição à flexão de joelho e ao reflexo aquileu.
#
9|muscle|Fisiologia muscular|Do estímulo ao sarcômero|muscle
Do impulso na placa motora ao deslizamento dos filamentos, siga as etapas de contração e relaxamento.
Em um diagrama, identifique o que muda no sarcômero quando a fibra encurta e o que mantém seu comprimento.
Para que serve ATP no ciclo de pontes cruzadas?|miosina,desprendimento,cálcio|A ligação de ATP à miosina provoca desprendimento da actina. A hidrólise prepara a cabeça para outro ciclo. ATP também sustenta o transporte de cálcio de volta ao retículo.
Sarcômero|Unidade contrátil entre dois discos Z; miofibrilas são séries dessas unidades.
Filamento fino|Contém actina, troponina e tropomiosina.
Filamento grosso|Contém miosina, cujas cabeças interagem com actina.
Túbulos T|Conduzem a despolarização ao interior da fibra muscular.
Retículo sarcoplasmático|Armazena e libera cálcio para o acoplamento excitação-contração.
Troponina|Liga cálcio e promove a mudança do complexo regulatório do filamento fino.
Tropomiosina|Cobre os sítios de ligação à miosina em repouso.
Pontes cruzadas|Vínculos transitórios actina–miosina que produzem força.
Filamentos deslizantes|O comprimento dos filamentos se mantém; os discos Z se aproximam quando há encurtamento.
Relaxamento|Recaptação de cálcio pela SERCA permite que a tropomiosina volte a bloquear a interação.
Princípio de Henneman|Recrutamento costuma começar por unidades menores e progride com a demanda.
Hipertrofia e atrofia|Aumento e redução de tamanho das fibras em resposta a estímulos, desuso ou doença.
Adaptação neural|Mudanças de recrutamento e coordenação podem aumentar a força antes de hipertrofia mensurável.
#
10|muscle|Tipos de fibras musculares|Resistência, força e potência|fibers,muscle
Compare tipos I, IIa e IIx e interprete do que depende o recrutamento numa tarefa funcional.
Compare manter a postura, subir escadas repetidamente e saltar.
Um exercício ativa só um tipo de fibra?|demanda,recrutamento,fadiga|As unidades são recrutadas conforme demanda de força, controle neural e fadiga. Uma tarefa pode combinar tipos e a participação muda com a intensidade.
Tipo I|Fibras lentas, oxidativas e resistentes à fadiga.
Tipo IIa|Fibras rápidas com capacidade oxidativa e glicolítica intermediária.
Tipo IIx|Fibras rápidas de alta potência potencial e menor resistência à fadiga.
Mitocôndrias|Maior densidade favorece capacidade oxidativa em fibras do tipo I.
Mioglobina|Proteína que liga oxigênio e é mais abundante em fibras oxidativas.
Velocidade de encurtamento|Relaciona-se à isoforma da cadeia pesada de miosina.
Potência mecânica|Produto da força pela velocidade de movimento.
Manutenção postural|Tarefas de baixa força sustentada frequentemente usam unidades resistentes à fadiga.
Recrutamento crescente|Unidades adicionais participam quando aumenta a demanda de força.
Fadiga|Declínio transitório de desempenho, com componentes periféricos e centrais.
Envelhecimento|Desuso e alterações de unidades motoras podem comprometer a potência.
Plasticidade das fibras|Treino e desuso modificam propriedades metabólicas e contráteis.
Força muscular|Depende de área muscular, ativação neural, arquitetura e condições de teste.
#
11|muscle|Vias energéticas|A ressíntese de ATP no exercício|muscle,fibers
As vias energéticas contribuem ao mesmo tempo. A predominância varia conforme intensidade, duração e treinamento.
Compare um esforço explosivo curto, uma subida intensa e uma caminhada prolongada.
Como a duração e a intensidade afetam o predomínio energético?|simultânea,fosfocreatina,oxidativo|Todos os sistemas contribuem simultaneamente. A fosfocreatina tem alta taxa inicial, a glicólise ajuda em esforços intensos, e a contribuição oxidativa cresce com duração e demanda sustentada.
ATP|Fonte imediata de energia para processos como ciclo das pontes cruzadas e bombas iônicas.
Fosfocreatina|Transfere fosfato ao ADP para ressintetizar ATP rapidamente.
Creatina quinase|Catalisa a transferência de fosfato entre fosfocreatina e ADP.
Glicólise|Degrada glicose a piruvato, gerando ATP e equivalentes redutores.
Lactato|Resulta do metabolismo do piruvato e pode ser reutilizado como combustível.
Ciclo de Krebs|Oxida acetil-CoA e gera equivalentes redutores para a cadeia respiratória.
Cadeia de elétrons|Usa gradiente de prótons gerado pela transferência de elétrons até o oxigênio.
Fosforilação oxidativa|Produção de ATP pela ATP sintase movida pelo gradiente de prótons.
Lipídios|Fornecem substratos oxidáveis via beta-oxidação, com contribuição dependente da tarefa.
Carboidratos|Fornecem substrato à glicólise e ao metabolismo oxidativo.
Potência metabólica|Taxa de fornecimento energético por unidade de tempo.
Recuperação da fosfocreatina|Depende predominantemente do metabolismo oxidativo entre esforços.
Fadiga multifatorial|Disponibilidade de substrato, alterações iônicas e controle neural podem limitar o esforço.
#
12|muscle|Contrações musculares|Movimento, tensão e cadência|muscle,motor
Identifique o comportamento do músculo sob tensão em cada fase, considerando a articulação, gravidade e carga.
Explique o papel do quadríceps na subida e descida de um degrau, e numa pausa intermediária.
O que significa cadência 1:2?|convenção,concêntrica,excêntrica|Se a ordem definida for concêntrica:excêntrica, significa uma unidade de tempo na subida e duas na descida controlada. A convenção e o objetivo devem ser explicitados.
Concêntrica|Produção de força enquanto o músculo ativo encurta.
Excêntrica|Alongamento do músculo ativo enquanto produz tensão e controla a carga.
Isométrica|Tensão sem alteração apreciável no comprimento global ou no ângulo articular.
Isotônica|Em sentido estrito, tensão constante; exercícios com carga externa fixa podem ter tensão muscular variável.
Isocinética|Movimento controlado em velocidade angular constante, geralmente por equipamento.
Agachamento|Quadríceps atua excentricamente na descida controlada e concentricamente na subida.
Flexão de cotovelo|Com halter, flexores encurtam para elevar e alongam ativamente para baixar.
Elevação do calcanhar|Flexores plantares elevam concentricamente e controlam a volta excentricamente.
Sentar e levantar|Extensores ajudam a levantar concentricamente e desaceleram a fase de sentar excentricamente.
Trabalho mecânico|Depende de força e deslocamento; manter postura pode consumir energia sem trabalho externo.
Volume|Quantidade acumulada de trabalho ou repetições, conforme a métrica prescrita.
Intensidade|Magnitude de esforço ou carga relativa, conforme objetivo e medida utilizada.
Progressão|Ajuste da demanda conforme objetivo, resposta, tolerância e contexto de avaliação.
#
13|clinic|Força e funcionalidade|Da medida ao objetivo funcional|aged,cif
Organize medidas de força, amplitude, equilíbrio, marcha e função para responder perguntas diferentes.
Em um cenário fictício de risco de quedas, explique por que força isolada não mede mobilidade funcional.
O que distingue os graus 2 e 3 da MRC?|gravidade,eliminada,contra|Grau 2 é movimento com gravidade eliminada. Grau 3 realiza movimento contra a gravidade. Dor, compreensão e amplitude devem ser considerados no teste.
Grau 0 MRC|Ausência de contração observável ou palpável.
Grau 1 MRC|Contração perceptível sem movimento articular.
Grau 2 MRC|Movimento com gravidade eliminada.
Grau 3 MRC|Movimento contra a gravidade.
Grau 4 MRC|Movimento contra resistência com força abaixo da considerada normal.
Grau 5 MRC|Força considerada normal nas condições do teste.
Dinamometria|Mensuração instrumental de força sob condições padronizadas.
Goniometria|Mensuração de amplitude angular articular.
TUG|Cronometra levantar, caminhar três metros, virar, voltar e sentar sob protocolo.
Sentar e levantar|Teste de transferência e função de membros inferiores durante tarefa padronizada.
Equilíbrio estático|Manutenção de uma postura em relação à base de apoio.
Equilíbrio dinâmico|Controle da estabilidade enquanto o corpo ou a base de apoio se move.
Marcha|Observação de velocidade, simetria, apoio, assistência e ambiente.
#
14|clinic|Classificação Internacional de Funcionalidade|CIF, atividade e participação|cif
A CIF descreve funcionalidade como interação entre condição de saúde, pessoa e ambiente.
Transforme “teve amputação” em descrição de função, atividade, participação e contexto.
Capacidade e desempenho significam o quê?|ambiente,capacidade,desempenho|Capacidade descreve o que a pessoa consegue fazer em condições padronizadas. Desempenho descreve o que faz em seu ambiente habitual, com seus apoios ou barreiras.
CID|Classifica doenças e outras condições de saúde.
Funções do corpo (b)|Funções fisiológicas, incluindo funções psicológicas.
Estruturas do corpo (s)|Partes anatômicas, como membros e articulações.
Atividade (d)|Execução de uma tarefa ou ação.
Participação (d)|Envolvimento em situações da vida.
Fatores ambientais (e)|Ambiente físico, social e atitudinal que atua como barreira ou facilitador.
Fatores pessoais|Elementos individuais relevantes que não têm códigos específicos na CIF.
b280|Sensação de dor.
b730|Funções da força muscular.
b710 e b770|Funções relacionadas à mobilidade das articulações e ao padrão da marcha, respectivamente.
d450|Andar.
Qualificadores|Indicam magnitude de problemas, barreiras ou facilitadores conforme componente e avaliação.
Restrição de participação|Problema de envolvimento em uma situação de vida, como retornar ao trabalho comunitário.
#
15|sus|História e princípios do SUS|Direito à saúde e organização|cf,sus,social
Relacione a Reforma Sanitária e a Constituição de 1988 à organização de um sistema público universal.
Imagine o planejamento de reabilitação numa região em que todos têm direito ao cuidado, mas parte da população não consegue chegar aos serviços.
Como distinguir universalidade e equidade?|direito,necessidade,barreira|Universalidade garante acesso a todos. Equidade orienta respostas proporcionais às necessidades e barreiras para reduzir desigualdades evitáveis.
Reforma Sanitária|Movimento social e político em defesa da saúde como direito e transformação do sistema.
8ª Conferência Nacional de Saúde|Marco de 1986 da formulação de propostas da Reforma Sanitária.
Constituição de 1988|Reconhece, no art. 196, a saúde como direito de todos e dever do Estado.
Artigo 198|Prevê rede regionalizada e hierarquizada, descentralização, integralidade e participação da comunidade.
Universalidade|Direito de acesso às ações e serviços de saúde por todas as pessoas.
Integralidade|Articulação contínua de ações preventivas e assistenciais conforme necessidades.
Equidade|Resposta diferenciada às necessidades e barreiras para enfrentar desigualdades.
Descentralização|Distribuição de responsabilidades entre esferas de governo com direção única em cada esfera.
Regionalização|Organização interfederativa da oferta em regiões com fluxos pactuados.
Hierarquização|Organização de pontos com diferentes densidades tecnológicas e fluxos conforme a necessidade.
Participação social|Participação da comunidade na formulação e no controle das políticas de saúde.
Financiamento|Responsabilidade pública com participação das três esferas de governo.
Setor privado complementar|Pode participar complementarmente do SUS conforme a Constituição e a legislação.
#
16|sus|Leis orgânicas do SUS|O que cada norma organiza|sus,social,decreto
Separe as funções da Lei 8.080, da Lei 8.142 e do Decreto 7.508 na organização do SUS.
Se um município precisa discutir o funcionamento do conselho e pactuar cuidado regional, identifique a base de cada discussão.
Lei 8.080 e Lei 8.142, qual a diferença?|organização,participação,transferências|A 8.080 organiza ações, serviços e funcionamento do SUS. A 8.142 trata da participação comunitária e das transferências intergovernamentais de recursos.
Lei 8.080/1990|Dispõe sobre promoção, proteção, recuperação e organização das ações e serviços de saúde.
Artigo 3º da Lei 8.080|Reconhece determinantes e condicionantes como moradia, saneamento, renda, educação e transporte.
Artigo 7º da Lei 8.080|Reúne princípios e diretrizes do SUS.
Vigilância epidemiológica|Ações para conhecer, detectar ou prevenir mudanças nos fatores determinantes da saúde e recomendar medidas.
Vigilância sanitária|Ações para eliminar, diminuir ou prevenir riscos à saúde ligados ao ambiente, bens e serviços.
Lei 8.142/1990|Dispõe sobre participação da comunidade e transferências intergovernamentais.
Conferência de Saúde|Reúne-se ordinariamente a cada quatro anos para avaliar a situação e propor diretrizes.
Conselho de Saúde|Órgão permanente e deliberativo que atua na formulação e no controle da execução da política.
Paridade dos usuários|Representação de usuários paritária em relação ao conjunto dos demais segmentos nas instâncias previstas.
Decreto 7.508/2011|Regulamenta organização, planejamento, assistência e articulação interfederativa previstos na Lei 8.080.
Região de Saúde|Espaço contínuo de municípios limítrofes voltado à integração da organização e execução dos serviços.
RENASES|Relação Nacional de Ações e Serviços de Saúde.
RENAME|Relação Nacional de Medicamentos Essenciais.
#
17|sus|Territorialização|Conhecer o bairro para organizar o cuidado|pnas,sus
Território inclui circulação, vínculos, vulnerabilidades, serviços e recursos comunitários.
Mapeie um bairro fictício com escadarias, moradia dispersa e um grupo de convivência.
Como o território muda um plano de fisioterapia?|barreira,acesso,recursos|O território informa acesso, barreiras e recursos. Conhecer o trajeto e a rede de apoio pode mudar local, horário, articulação com a UBS e objetivos funcionais.
Território vivo|Espaço em transformação pelas relações sociais, culturais e econômicas.
População adscrita|População vinculada a uma equipe de referência e seu território.
Microárea|Recorte operacional para acompanhamento e organização de ações no território.
ACS|Agente comunitário que aproxima equipe e comunidade e participa de ações territoriais.
Mapeamento territorial|Registro de população, riscos, deslocamentos, serviços e ativos locais.
Diagnóstico territorial|Interpretação de dados e escuta comunitária para priorizar necessidades.
Visita domiciliar|Estratégia territorial para compreender ambiente, apoio e barreiras conforme indicação e fluxo.
Cadastro individual e domiciliar|Base de registro para conhecer a população, com cuidados de privacidade.
e-SUS APS|Estratégia de organização e informatização de informações da APS.
Vulnerabilidade|Exposição ou menor capacidade de lidar com riscos, influenciada pelo contexto.
Ativo comunitário|Recurso local que pode ampliar proteção, apoio ou participação.
Busca ativa|Identificação planejada de pessoas ou situações que demandam acompanhamento.
Indicador territorial|Medida acompanhada no tempo para orientar decisões e avaliar acesso ou resultados.
#
18|sus|Determinantes sociais da saúde|O contexto que condiciona o cuidado|sus,pnas,cif
Renda, trabalho, educação, moradia e mobilidade moldam exposição, oportunidades e acesso ao cuidado.
Compare duas pessoas com a mesma limitação física e trajetos completamente diferentes até a unidade.
Por que faltar a sessões não prova falta de adesão?|acesso,transporte,contexto|Investigue transporte, horários, renda, apoio, comunicação e experiência com o serviço. As barreiras podem exigir mudança do plano e articulação com a rede.
Renda|Afeta alimentação, transporte, moradia e capacidade de arcar com custos indiretos.
Escolaridade|Pode influenciar acesso a informação e oportunidades de trabalho.
Trabalho|Jornada, vínculo e exposição a riscos influenciam saúde e comparecimento.
Moradia|Condições físicas e acessibilidade influenciam segurança e funcionalidade.
Saneamento|Condiciona exposições ambientais e risco de adoecimento.
Transporte|Define tempo, custo e viabilidade do acesso aos pontos da rede.
Insegurança alimentar|Acesso irregular ou insuficiente a alimentação adequada.
Racismo estrutural|Produz desigualdades sistemáticas nas condições de vida, exposição e acesso.
Desigualdade|Diferença observável entre grupos ou territórios.
Iniquidade|Desigualdade considerada injusta e evitável.
Intersetorialidade|Articulação entre saúde, assistência, educação, transporte ou outros setores.
Apoio social|Recursos emocionais, práticos e informacionais de redes de convivência.
Plano compartilhado|Define ações viáveis considerando preferências, recursos e barreiras.
#
19|sus|Rede de Atenção à Saúde|Conectar serviços e manter continuidade|ras,decreto,pnas
A RAS articula pontos de atenção com diferentes funções. A APS coordena o cuidado na rede e acompanha longitudinalmente.
Desenhe a relação entre UBS, regulação, hospital e reabilitação após alta de um caso fictício.
O que muda entre referência e contrarreferência?|encaminhamento,retorno,continuidade|Referência organiza o acesso a outro ponto com informações úteis. Contrarreferência devolve achados e plano à origem para garantir continuidade.
UBS|Unidade que oferece ações de APS no território e acompanha o cuidado.
APS|Atenção de primeiro contato, longitudinal, integral e coordenadora do cuidado.
CER|Centro Especializado em Reabilitação da rede de cuidados à pessoa com deficiência.
UPA|Ponto fixo de atenção às urgências que integra a rede.
SAMU|Serviço móvel pré-hospitalar de urgência acionado pelo 192.
Hospital|Oferece internação e atenção de maior densidade tecnológica segundo seu papel regional.
Atenção domiciliar|Modalidade de cuidado no domicílio, articulada com a rede.
Regulação|Organiza acesso segundo protocolos, necessidades e oferta regional.
Referência|Encaminhamento com motivo, informações relevantes e objetivo assistencial.
Contrarreferência|Devolutiva ao serviço de origem sobre avaliação, conduta e continuidade.
Pontos de atenção|Serviços conectados por fluxos, com funções complementares.
Sistema de apoio|Recursos como diagnóstico, terapêutica e assistência farmacêutica.
Sistema logístico|Componentes como transporte sanitário, regulação e informação clínica.
#
20|sus|Assistência social, CRAS e INSS|Direitos, orientação e proteção social|bpc,cif
Distinga assistência social, previdência e saúde ao discutir acesso a direitos.
Em um caso fictício de pessoa idosa sem aposentadoria, descreva onde orientar sobre cadastro e onde se solicita o BPC.
BPC é aposentadoria?|assistencial,contribuição,INSS|O BPC é assistencial e dispensa contribuição previdenciária. O INSS operacionaliza o requerimento e a análise; o CRAS pode orientar e apoiar o acesso ao Cadastro Único.
SUAS|Sistema Único de Assistência Social, que organiza serviços e benefícios socioassistenciais.
CRAS|Unidade de proteção social básica e referência territorial para famílias em vulnerabilidade.
CREAS|Unidade de proteção social especial para situações de violação de direitos.
Cadastro Único|Registro utilizado na identificação de famílias para programas sociais.
BPC|Benefício assistencial de um salário mínimo para idosos com 65 anos ou mais e pessoas com deficiência que atendam aos critérios legais.
INSS|Autarquia que operacionaliza benefícios previdenciários e requerimentos do BPC.
Aposentadoria|Benefício previdenciário sujeito às regras de filiação e requisitos legais aplicáveis.
Vulnerabilidade socioeconômica|Condição que demanda avaliação dos critérios vigentes e da composição familiar.
Avaliação biopsicossocial|Integra dados médicos e sociais na avaliação de deficiência para o BPC.
Laudo e funcionalidade|Documento profissional pode descrever atividades e barreiras, sem prometer concessão.
Canais de requerimento|O BPC pode ser requerido pelos canais oficiais do INSS.
Intersetorialidade com a UBS|Equipe de saúde pode compartilhar encaminhamentos e apoiar documentação conforme regras de sigilo.
Renda e elegibilidade|Critérios são avaliados oficialmente e podem mudar; ausência de aposentadoria não garante concessão.
#
21|clinic|Diabetes e pé diabético|Sensibilidade protetora e rede de cuidado|foot,ras
Conecte alterações sensitivas, carga mecânica, perfusão e acesso aos serviços em casos de risco para o pé.
No caso integrado de 76 anos, explique como perda sensitiva e barreiras territoriais podem atrasar a identificação de lesões.
Por que uma ferida pode doer pouco?|sensibilidade,neuropatia,proteção|A neuropatia periférica pode diminuir a sensibilidade protetora. Ausência de dor não exclui lesão importante. Perfusão, pele e contexto devem ser examinados em conjunto.
Diabetes mellitus|Grupo de condições com hiperglicemia por alterações da secreção ou ação de insulina.
Neuropatia distal|Comprometimento frequentemente distal e simétrico, com componentes sensitivos, motores e autonômicos.
Perda de sensibilidade protetora|Dificulta perceber pressão, trauma ou ferida no pé.
Monofilamento de 10 g|Instrumento padronizado para rastrear perda de sensibilidade protetora.
Sensibilidade vibratória|Pode ser examinada com diapasão, complementando a avaliação de fibras grossas.
Inspeção do pé|Examina pele, deformidades, calosidades, feridas e calçados no contexto clínico.
Perfusão|Exame vascular integra pulsos e outros achados; neuropatia e isquemia podem coexistir.
Úlcera neuropática|Pode associar perda sensitiva e carga repetida sobre áreas de pressão.
Sinais de infecção|Mudanças locais ou sistêmicas requerem avaliação pela equipe assistencial e pelo fluxo local.
Redução de pressão|Princípio de proteção de áreas de carga, aplicado pela equipe conforme avaliação.
Papel da APS|Acompanhamento, prevenção, estratificação de risco e coordenação com outros serviços.
Autocuidado apoiado|Educação que considera capacidade real da pessoa, calçados, apoio e recursos.
Risco após amputação|O membro contralateral e o membro residual também necessitam acompanhamento.
#
22|clinic|Amputação e reabilitação|Função, mobilidade e participação|amput,cif
A reabilitação envolve cuidado do membro residual, função, ambiente e participação, com ou sem prótese.
Compare objetivos de transferência e mobilidade de dois casos fictícios com níveis de amputação diferentes.
O que muda entre transtibial e transfemoral?|joelho,controle,funcional|A transtibial preserva a articulação do joelho; a transfemoral não. O planejamento envolve controle de quadril e tronco, demanda energética, ambiente e metas da pessoa.
Transtibial|Amputação abaixo da articulação do joelho.
Transfemoral|Amputação acima do joelho através do fêmur.
Membro residual|Segmento remanescente do membro amputado.
Dor residual|Dor percebida no membro residual; pode ter causas diferentes de dor fantasma.
Sensação fantasma|Percepção não necessariamente dolorosa do membro ausente.
Dor fantasma|Experiência de dor percebida no membro ausente.
Fase pré-protética|Educação, avaliação de pele, edema, amplitude, força, transferências e mobilidade conforme a equipe.
Contraturas|Perda de amplitude a ser avaliada; padrões de posicionamento e nível de amputação influenciam o risco.
Abdutores do quadril|Contribuem para estabilidade pélvica em apoio e marcha.
Extensores do quadril|Contribuem para levantar, controlar o tronco e estabilizar durante apoio.
Dispositivo auxiliar|Escolha depende de equilíbrio, força de membros superiores, descarga, treino e contexto.
Prótese|Dispositivo cuja indicação requer avaliação de objetivos, condições clínicas, capacidade e ambiente.
Equipe multiprofissional|Pode incluir fisioterapia, terapia ocupacional, enfermagem, medicina, psicologia e serviço social.
#
23|clinic|Raciocínio clínico fisioterapêutico|Da hipótese à reavaliação|cif,aged
Estruture o processo de avaliação em problemas, hipóteses testáveis, metas e indicadores de evolução.
No caso fictício de marcha limitada, diferencie o que foi observado, o que é hipótese e o que precisa ser medido.
Como formular uma meta funcional?|tarefa,medida,prazo|Defina com a pessoa uma tarefa relevante, condições de execução e indicador de progresso, com prazo ajustável ao contexto e à reavaliação.
Queixa principal|Motivo de procura na perspectiva da pessoa.
Anamnese|História da condição, sintomas, contexto, objetivos e tratamentos anteriores.
Hipótese|Explicação provisória vinculada a dados e sujeita a revisão.
Exame físico|Testes escolhidos para investigar hipóteses e capacidade funcional.
Sinais de alerta|Achados que requerem consideração de risco e articulação com a rede conforme fluxo.
Medida de base|Registro inicial padronizado usado para comparar evolução.
Diagnóstico fisioterapêutico|Síntese da funcionalidade e das limitações sob avaliação profissional.
Meta compartilhada|Objetivo escolhido com participação da pessoa e consideração de preferências.
Indicador de resultado|Medida que acompanha se uma mudança relevante ocorreu.
Reavaliação|Repetição de medidas e revisão de hipótese ou plano após intervalo definido.
Segurança|Identificação de fatores de risco antes de selecionar atividades ou carga.
Adesão|Participação no cuidado condicionada também por acesso, vínculo e viabilidade.
Tomada de decisão compartilhada|Integra evidências, experiência profissional e preferências da pessoa.
#
24|sus|Ecomapa e genograma|Família, vínculos e rede de apoio|pnas,cif
Use ferramentas gráficas para entender configuração familiar e ligações externas relevantes para o cuidado.
Para um paciente fictício que vive com a neta, represente relações familiares e vínculos com UBS, associação e transporte.
Qual a diferença entre genograma e ecomapa?|família,gerações,rede|Genograma organiza composição e relações familiares ao longo de gerações. Ecomapa mostra as ligações da pessoa ou família com serviços, pessoas e instituições externas.
Genograma|Representação esquemática da estrutura e das relações familiares ao longo de gerações.
Ecomapa|Representação dos vínculos entre pessoa ou família e recursos externos.
Pessoa índice|Pessoa focal em torno da qual se estabelece o levantamento familiar.
Gerações|Camadas usadas para organizar temporalmente os membros da família no genograma.
Legenda|Registra o significado dos símbolos e das linhas utilizados.
Vínculo forte|Relação de apoio consistente que deve ser confirmada com a pessoa.
Vínculo frágil|Relação de apoio limitada ou instável no momento avaliado.
Vínculo conflituoso|Relação percebida como geradora de tensão ou sobrecarga.
Fluxo de apoio|Sentido em que apoio material, emocional ou informacional circula.
Rede formal|Apoios institucionais, como UBS, escola ou serviço social.
Rede informal|Apoios de familiares, vizinhos, amigos e grupos comunitários.
Sobrecarga do cuidador|Necessidade a investigar quando o cuidado depende de poucas pessoas.
Atualização do mapa|Revisão dos vínculos quando mudam residência, serviços ou disponibilidade de apoio.
`;

export const modules = material.trim().split(/\n#\n/).map(block => {
  const [header, intro, application, oral, ...facts] = block.trim().split('\n');
  const [id, area, title, subtitle, refs] = header.split('|');
  const [prompt, keywords, model] = oral.split('|');
  return {
    id: Number(id), area, title, subtitle, intro, application,
    oral: { prompt, keywords: keywords.split(','), model },
    refs: refs.split(',').map(key => source[key]),
    facts: facts.map(line => {
      const [term, description] = line.split('|');
      return { term, description };
    }),
  };
});
