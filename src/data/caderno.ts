import { fragmentos007a010 } from "./caderno-007-010";

export interface Fragmento {
  id: string;
  numero: string;
  titulo: {
    pt: string;
    en: string;
  };
  subtitulo: {
    pt: string;
    en: string;
  };
  descricao: {
    pt: string;
    en: string;
  };
  conteudo: {
    pt: FragmentoBloco[];
    en: FragmentoBloco[];
  };
  tags: string[];
  data: string;
  lastmod?: string;
  slug: string;
  videoUrl?: string;
  cta?: {
    url: string;
    label: { pt: string; en: string };
  };
}

export interface FragmentoBloco {
  tipo: "paragrafo" | "citacao" | "topicos" | "divisor" | "destaque";
  texto?: string;
  autor?: string;
  itens?: string[];
}

export const fragmentos: Fragmento[] = [
  {
    id: "001",
    numero: "FRAGMENTO 001",
    titulo: {
      pt: "A Matemática do Descarte Humano",
      en: "The Mathematics of Human Disposal"
    },
    subtitulo: {
      pt: "Sociologia Industrial, Biopolítica e o Ciclo do Ativo Orgânico",
      en: "Industrial Sociology, Biopolitics and the Organic Asset Cycle"
    },
    descricao: {
      pt: "O sistema não governa pessoas. Ele administra variáveis biológicas. Uma análise do ciclo de vida humano como ativo orgânico dentro da lógica do capital.",
      en: "The system does not govern people. It manages biological variables. An analysis of the human life cycle as an organic asset within the logic of capital."
    },
    conteudo: {
      pt: [
        {
          tipo: "citacao",
          texto: "O sistema não governa pessoas; ele administra variáveis biológicas.",
        },
        {
          tipo: "paragrafo",
          texto: "O que chamamos de vida tem, para o capital, uma estrutura simples: entrada, operação e descarte. Não há crueldade nisso. Há apenas matemática."
        },
        {
          tipo: "destaque",
          texto: "O humano deixou de ser um corpo a ser punido para se tornar uma métrica a ser otimizada."
        },
        {
          tipo: "topicos",
          itens: [
            "Poder Disciplinar: Adestra o corpo individual. Cria peças mecanicamente úteis.",
            "Biopoder: Sequestra o movimento vivo. Foca na espécie.",
            "A Tática: Regulação fina e estatística. Fazer viver e deixar morrer."
          ]
        },
        {
          tipo: "paragrafo",
          texto: "Michel Foucault nomeou essa transição de disciplinar para biopolítica. O corpo individual passa a ser apenas o nível mais granular de uma administração que opera em escala de população."
        },
        {
          tipo: "citacao",
          texto: "O tempo de vida humano realocado como tempo de capital.",
        },
        {
          tipo: "paragrafo",
          texto: "O ciclo tem três fases. Na Formatação, de 0 a 16 anos, o humano é passivo financeiro. A escola não ensina a pensar; é um centro de calibração para obediência e adequação ao mercado. Nutrição mínima, vacinas e direitos básicos representam o custo de manutenção do ativo. O objetivo: garantir que a peça não quebre antes de gerar o primeiro retorno sobre o investimento."
        },
        {
          tipo: "paragrafo",
          texto: "Na Extração, de 16 a 70 anos, começa a Grande Moenda. Você vende seu tempo vitalícia e irreversivelmente para sobreviver. A ilusão de crescimento é o mecanismo da máquina para aumentar consumo, impostos e giro econômico. O controle toyotista sequestra não só o corpo, mas a subjetividade. A empresa exige seus desejos e sua lealdade."
        },
        {
          tipo: "paragrafo",
          texto: "Quando inserido na divisão do trabalho, o indivíduo é desapropriado de sua essência. O ciclo é simples: trabalho fragmentado gera perda da totalidade, que gera alienação, que gera coisificação, que reinicia o trabalho fragmentado. Relações humanas tornam-se relações mercantis. O trabalhador empobrece existencialmente à medida que produz mais riqueza material."
        },
        {
          tipo: "citacao",
          texto: "Você é uma peça substituível; se uma falha, outra assume instantaneamente.",
        },
        {
          tipo: "paragrafo",
          texto: "No Descarte, 70 anos acima, o gatilho é simples: quando o custo de manutenção da vida, saúde e previdência, supera a capacidade de gerar lucro. A aposentadoria não é um prêmio; é o protocolo oficial de desligamento da máquina. A força de trabalho perde seu valor de uso para o capital. O trabalhador idoso é forçado à informalidade ou ao abandono."
        },
        {
          tipo: "paragrafo",
          texto: "Sem a função produtiva, o sistema cessa as interações. Asilos e retiros operam como aterros para ativos inoperantes. O indivíduo, despido de sua utilidade comercial, volta a ser apenas um número, mas agora, um passivo que o sistema deseja subtrair."
        },
        {
          tipo: "topicos",
          itens: [
            "Vida Nua (Giorgio Agamben): A vida despida de direitos políticos e morais, reduzida à mera existência biológica. Aquele cuja morte não gera remorso sistêmico.",
            "Necropolítica (Achille Mbembe): A política da modernidade onde a razão é substituída pela destruição. O poder soberano definido por quem importa fazer viver e quem é aceitável deixar morrer.",
            "Obsolescência Humana Produtiva (Medrado / Direito do Trabalho): Assim como eletrodomésticos, o ser humano é tratado como mercadoria com tempo pré-determinado de vida útil."
          ]
        },
        {
          tipo: "destaque",
          texto: "O sistema não é mau. Ele é apenas estatística. Ele não odeia você. Ele não conspira contra você. Ele apenas calcula você."
        },
        {
          tipo: "paragrafo",
          texto: "A crueldade do capitalismo contemporâneo reside em sua racionalidade absoluta. Ele submete a humanidade à finalidade matemática da produção, onde a vida é um detalhe operacional."
        },
        {
          tipo: "citacao",
          texto: "A liberdade começa exatamente no momento em que você aceita a sua total insignificância para a engrenagem.",
        },
        {
          tipo: "topicos",
          itens: [
            "Pare de esperar lealdade da máquina.",
            "Entenda sua condição de Variável Orgânica.",
            "Assuma o controle do tempo que o sistema ainda não sequestrou."
          ]
        },
        {
          tipo: "paragrafo",
          texto: "A verdade é a única defesa contra o algoritmo."
        },
        {
          tipo: "paragrafo",
          texto: "Seja Verme."
        }
      ],
      en: [
        {
          tipo: "citacao",
          texto: "The system does not govern people; it manages biological variables.",
        },
        {
          tipo: "paragrafo",
          texto: "What we call life has, for capital, a simple structure: input, operation and disposal. There is no cruelty in this. There is only mathematics."
        },
        {
          tipo: "destaque",
          texto: "The human stopped being a body to be punished and became a metric to be optimized."
        },
        {
          tipo: "topicos",
          itens: [
            "Disciplinary Power: Trains the individual body. Creates mechanically useful parts.",
            "Biopower: Sequesters living movement. Focuses on the species.",
            "The Tactic: Fine and statistical regulation. Making live and letting die."
          ]
        },
        {
          tipo: "paragrafo",
          texto: "Michel Foucault named this transition from disciplinary to biopolitical. The individual body becomes merely the most granular level of an administration that operates at the scale of population."
        },
        {
          tipo: "citacao",
          texto: "Human lifetime reallocated as capital time.",
        },
        {
          tipo: "paragrafo",
          texto: "The cycle has three phases. In Formatting, from 0 to 16 years, the human is a financial liability. School does not teach thinking; it is a calibration center for obedience and market adequacy. Minimum nutrition, vaccines and basic rights represent the asset maintenance cost. The objective: ensure the part does not break before generating the first return on investment."
        },
        {
          tipo: "paragrafo",
          texto: "In Extraction, from 16 to 70 years, the Great Grinder begins. You sell your time permanently and irreversibly to survive. The illusion of growth is the machine's mechanism to increase consumption, taxes and economic turnover. Toyotist control sequesters not only the body, but subjectivity. The company demands your desires and your loyalty."
        },
        {
          tipo: "paragrafo",
          texto: "When inserted into the division of labor, the individual is dispossessed of their essence. The cycle is simple: fragmented work generates loss of totality, which generates alienation, which generates reification, which restarts fragmented work. Human relations become mercantile relations. The worker becomes existentially poorer as they produce more material wealth."
        },
        {
          tipo: "citacao",
          texto: "You are a replaceable part; if one fails, another takes over instantly.",
        },
        {
          tipo: "paragrafo",
          texto: "In Disposal, 70 years and above, the trigger is simple: when the cost of maintaining life, health and pension, exceeds the capacity to generate profit. Retirement is not a reward; it is the official shutdown protocol of the machine. The labor force loses its use value for capital. The elderly worker is forced into informality or abandonment."
        },
        {
          tipo: "paragrafo",
          texto: "Without the productive function, the system ceases interactions. Nursing homes and retreats operate as landfills for inoperative assets. The individual, stripped of commercial utility, returns to being just a number, but now, a liability the system wishes to subtract."
        },
        {
          tipo: "topicos",
          itens: [
            "Bare Life (Giorgio Agamben): Life stripped of political and moral rights, reduced to mere biological existence. The one whose death generates no systemic remorse.",
            "Necropolitics (Achille Mbembe): The politics of modernity where reason is replaced by destruction. Sovereign power defined by who matters to make live and who it is acceptable to let die.",
            "Productive Human Obsolescence (Medrado / Labor Law): Like household appliances, the human being is treated as merchandise with a predetermined useful life."
          ]
        },
        {
          tipo: "destaque",
          texto: "The system is not evil. It is merely statistics. It does not hate you. It does not conspire against you. It simply calculates you."
        },
        {
          tipo: "paragrafo",
          texto: "The cruelty of contemporary capitalism lies in its absolute rationality. It subjects humanity to the mathematical purpose of production, where life is an operational detail."
        },
        {
          tipo: "citacao",
          texto: "Freedom begins exactly at the moment you accept your total insignificance to the machine.",
        },
        {
          tipo: "topicos",
          itens: [
            "Stop expecting loyalty from the machine.",
            "Understand your condition as an Organic Variable.",
            "Take control of the time the system has not yet seized."
          ]
        },
        {
          tipo: "paragrafo",
          texto: "Truth is the only defense against the algorithm."
        },
        {
          tipo: "paragrafo",
          texto: "Be a Worm."
        }
      ]
    },
    tags: ["biopolitica", "trabalho", "capitalismo", "foucault", "alienacao"],
    data: "2026-03-04",
    slug: "matematica-do-descarte-humano"
  },
  {
    id: "002",
    numero: "FRAGMENTO 002",
    titulo: {
      pt: "O Que É o Bem?",
      en: "What Is the Good?"
    },
    subtitulo: {
      pt: "A Pergunta que o Concreto Esconde",
      en: "The Question the Concrete Conceals"
    },
    descricao: {
      pt: "Três palavras. A pergunta mais antiga da história. Você a respondeu hoje, em silêncio, sem saber de onde veio a resposta.",
      en: "Three words. The oldest question in history. You answered it today, in silence, not knowing where the answer came from."
    },
    conteudo: {
      pt: [
        {
          tipo: "citacao",
          texto: "Sem aplauso, sem destino, sem sentido. Mas o Verme não para."
        },
        {
          tipo: "paragrafo",
          texto: "Três palavras. A pergunta mais antiga da história. Ela construiu impérios e justificou guerras. Você a respondeu hoje, em silêncio, ao escolher o que postar, o que comer ou o que defender. O problema não é a resposta. É o fato de você não saber de onde ela veio."
        },
        {
          tipo: "destaque",
          texto: "Identificar de onde vem o que você chama de Bem é talvez o único gesto genuinamente intelectual que resta em um mundo que responde antes de pensar."
        },
        {
          tipo: "paragrafo",
          texto: "Em 800 d.C., no coração de Bagdá, o califa Al-Mamun sonhou com Aristóteles. Perguntou ao filósofo: o que é o Bem? A resposta organizou centros intelectuais e dividiu o mundo entre os que sabem e os que precisam ser guiados."
        },
        {
          tipo: "topicos",
          itens: [
            "Razão: o bem que pode ser provado e verificado. Não depende de quem você é ou no que acredita. É a lógica pura.",
            "Lei Divina: valores que estruturam a convivência quando a razão sozinha não alcança a todos. É o que orienta o comportamento coletivo.",
            "Opinião Pública: o que a maioria chama de certo. O que o grupo aprova. O que ninguém questiona porque todos repetem."
          ]
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Vivemos em um mundo que produz mais informação do que conseguimos processar. Nesse caos, quem não possui uma hierarquia interna de validação torna-se refém."
        },
        {
          tipo: "destaque",
          texto: "Algoritmos e engenharia social são desenhados para ocupar o andar da opinião pública antes que a razão chegue. A maioria das brigas online acontece inteiramente na base da pirâmide."
        },
        {
          tipo: "paragrafo",
          texto: "O Verme não procura luz. Ele procura sentido. Para o Verme, a verdade reside na inspeção antes da reação. Três perguntas. Antes de compartilhar, decidir ou defender."
        },
        {
          tipo: "topicos",
          itens: [
            "Razão: eu consigo demonstrar isso? Existe evidência verificável ou estou assumindo porque parece lógico?",
            "Valores: isso está alinhado com o que eu realmente acredito ou com valores que apenas herdei sem questionar?",
            "Consenso: estou pensando isso porque é verdade ou porque todos ao meu redor pensam igual?"
          ]
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Se você não passou pelos três andares antes de apertar um botão ou emitir um veredito, não foi você quem decidiu. Foi uma manipulação externa operando no automático."
        },
        {
          tipo: "citacao",
          texto: "Ver o mundo como ele é, frio, indiferente e real, não é desesperança. É lucidez."
        },
        {
          tipo: "paragrafo",
          texto: "O Verme observa. Não conclui. Não convida. Continua."
        },
        {
          tipo: "paragrafo",
          texto: "Seja Verme."
        }
      ],
      en: [
        {
          tipo: "citacao",
          texto: "No applause, no destination, no meaning. And still, the Worm keeps crawling."
        },
        {
          tipo: "paragrafo",
          texto: "Three words. The oldest question in history. It built empires and justified wars. You answered it today, in silence, when you chose what to post, what to eat, or what to defend. The problem is not the answer. It is the fact that you do not know where it came from."
        },
        {
          tipo: "destaque",
          texto: "Identifying where what you call the Good comes from is perhaps the only genuinely intellectual gesture left in a world that answers before it thinks."
        },
        {
          tipo: "paragrafo",
          texto: "In 800 AD, at the heart of Baghdad, Caliph Al-Mamun dreamed of Aristotle. He asked the philosopher: what is the Good? The answer organized intellectual centers and divided the world between those who know and those who need to be guided."
        },
        {
          tipo: "topicos",
          itens: [
            "Reason: the good that can be proven and verified. It does not depend on who you are or what you believe. It is pure logic.",
            "Divine Law: values that structure coexistence when reason alone cannot reach everyone. It is what guides collective behavior.",
            "Public Opinion: what the majority calls right. What the group approves. What no one questions because everyone repeats it."
          ]
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "We live in a world that produces more information than we can process. In this chaos, those without an internal hierarchy of validation become hostages."
        },
        {
          tipo: "destaque",
          texto: "Algorithms and social engineering are designed to occupy the public opinion floor before reason arrives. Most online fights happen entirely at the base of the pyramid."
        },
        {
          tipo: "paragrafo",
          texto: "The Worm does not seek light. It seeks meaning. For the Worm, truth lies in inspection before reaction. Three questions. Before sharing, deciding, or defending."
        },
        {
          tipo: "topicos",
          itens: [
            "Reason: can I demonstrate this? Is there verifiable evidence, or am I assuming because it seems logical?",
            "Values: is this aligned with what I genuinely believe, or with values I simply inherited without questioning?",
            "Consensus: am I thinking this because it is true, or because everyone around me thinks the same?"
          ]
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "If you did not pass through the three floors before pressing a button or issuing a verdict, it was not you who decided. It was an external manipulation running on autopilot."
        },
        {
          tipo: "citacao",
          texto: "Seeing the world as it is, cold, indifferent, and real, is not despair. It is lucidity."
        },
        {
          tipo: "paragrafo",
          texto: "The Worm observes. Does not conclude. Does not invite. Continues."
        },
        {
          tipo: "paragrafo",
          texto: "Be a Worm."
        }
      ]
    },
    tags: ["filosofia", "razao", "manipulacao", "lucidez", "etica", "niilismo"],
    data: "2026-05-07",
    lastmod: "2026-05-07",
    slug: "o-que-e-o-bem",
    videoUrl: "https://www.youtube.com/watch?v=OzrznMEFXM8"
  },
  {
    id: "003",
    numero: "FRAGMENTO 003",
    titulo: {
      pt: "1971: O Ano em que o Dinheiro Deixou de Existir",
      en: "1971: The Year Money Stopped Existing"
    },
    subtitulo: {
      pt: "Camp David, o fim do padrão ouro e a origem do teu desgaste",
      en: "Camp David, the end of the gold standard and the origin of your exhaustion"
    },
    descricao: {
      pt: "Existe uma data exata em que o seu dinheiro começou a valer menos. Não foi inflação normal, não foi azar, não foi o mercado. Foi uma decisão tomada em agosto de 1971 e nunca revertida.",
      en: "There is an exact date when your money began to lose value. Not ordinary inflation, not bad luck, not the market. It was a decision made in August 1971 and never reversed."
    },
    conteudo: {
      pt: [
        {
          tipo: "citacao",
          texto: "O dólar é a nossa moeda, mas o problema é de vocês."
        },
        {
          tipo: "paragrafo",
          texto: "Existe uma data exata em que o seu dinheiro começou a valer menos. Não foi inflação normal. Não foi azar. Não foi o mercado. Foi apenas uma decisão tomada em Camp David, um complexo presidencial isolado nas florestas de Maryland, longe de qualquer controle público, no dia 13 de agosto de 1971."
        },
        {
          tipo: "paragrafo",
          texto: "A partir daquele momento, o seu salário, a sua poupança e o seu esforço começaram a derreter devagar, todo santo dia, sem você perceber. É por isso que hoje você trabalha muito, vive apertado e ainda assim o dinheiro some no fim do mês como se o bolso tivesse um buraco. E o pior: aquela decisão nunca foi revertida. Ainda está valendo."
        },
        {
          tipo: "destaque",
          texto: "Nenhum jornalista entrou naquela sala. Nenhuma outra nação foi consultada. Nenhum voto foi convocado. Quinze homens decidiram o tamanho do seu apartamento e a qualidade do que você come."
        },
        {
          tipo: "paragrafo",
          texto: "Isso não é teoria da conspiração. É história documentada, e é a origem direta de por que você produz mais e vive pior."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Para entender a queda, é preciso entender como tudo começou. Volte a 1944, em Bretton Woods, New Hampshire. O mundo destruído pela guerra decide que precisa de uma âncora financeira estável. A solução: o dólar americano seria fixado em 35 dólares por onça de ouro, e todas as outras moedas do planeta seriam fixadas ao dólar."
        },
        {
          tipo: "paragrafo",
          texto: "O homem que desenhou esse sistema se chamava Harry Dexter White. Ele garantiu, com a soberba clássica de quem dita as regras do jogo, que dólar e ouro eram agora exatamente a mesma coisa. Anos depois, arquivos de inteligência revelaram que White era um agente de influência soviético. O arquiteto do dinheiro moderno trabalhava para o outro lado. O sistema já nascia torto."
        },
        {
          tipo: "topicos",
          itens: [
            "Privilégio exorbitante: os Estados Unidos podiam imprimir a moeda de reserva do mundo a custo físico quase zero, enquanto o resto do planeta precisava produzir bens reais para obter os mesmos papéis verdes.",
            "Paradoxo de Triffin: para o comércio mundial crescer, o mundo precisava de dólares. Para o mundo ter dólares, os Estados Unidos precisavam operar em déficit constante.",
            "A falha: quanto mais papel circulava lá fora, menor a confiança de que os cofres americanos tinham ouro físico suficiente para honrar a conversão."
          ]
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Nos anos 60, o blefe começou a ruir. Charles de Gaulle, presidente da França, percebeu que o dólar era uma promessa vazia. Ele não queria papel, queria o metal. Entre 1963 e 1966 a França repatriou mais de 3.300 toneladas de ouro físico de Nova Iorque e Londres para Paris. Foram 44 viagens de navios cargueiros e 129 voos da Air France carregados de ouro. Uma humilhação geopolítica silenciosa."
        },
        {
          tipo: "paragrafo",
          texto: "Em agosto de 1971, Georges Pompidou enviou um navio de guerra ao porto de Nova Iorque para resgatar o restante dos depósitos franceses. Dias depois, a Grã Bretanha exigiu a conversão imediata de 3 bilhões de dólares em ouro. Fort Knox estava secando, e o mundo inteiro sabia."
        },
        {
          tipo: "paragrafo",
          texto: "Chegamos a Camp David, entre 13 e 15 de agosto de 1971. Enquanto os economistas debatiam a falência do império na sala de reuniões, Richard Nixon tinha outra preocupação: resistia a anunciar a quebra do padrão ouro no domingo à noite porque isso interromperia Bonanza, a série de faroeste mais popular da televisão americana, semanas antes do início da sua campanha de reeleição."
        },
        {
          tipo: "destaque",
          texto: "A audiência de um faroeste importava mais que o destino financeiro do planeta."
        },
        {
          tipo: "paragrafo",
          texto: "Ele cedeu. Na noite de 15 de agosto, Nixon foi à televisão e suspendeu unilateralmente a conversibilidade do dólar em ouro. Bretton Woods morreu ali, substituída por papel fiduciário puro, baseado apenas em promessas armadas. Quando os europeus protestaram, o secretário do Tesouro John Connally resumiu a filosofia americana: o dólar é a nossa moeda, mas o problema é de vocês. Não foi um desabafo arrogante. Foi doutrina oficial, e continua sendo."
        },
        {
          tipo: "paragrafo",
          texto: "O caos que se seguiu foi imediato. Nixon tentou conter a inflação por decreto e congelou salários e preços por 90 dias. Pecuaristas se recusaram a mandar gado para o abate porque o preço tabelado era menor que o custo. Avicultores afogaram os próprios pintinhos porque alimentá los sob o teto de preço gerava prejuízo instantâneo. Supermercados ficaram desabastecidos. O dinheiro agora era uma abstração flutuante."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Até 1971, a produtividade do trabalho e o salário real subiam de mãos dadas, na mesma proporção. Em 1972, um ano depois do calote de Camp David, as linhas se separam para sempre. Você produz muito mais, a tecnologia evoluiu, a eficiência explodiu, e a sua remuneração real estagnou."
        },
        {
          tipo: "destaque",
          texto: "A diferença entre o que você produz e o que você recebe não sumiu no ar. Ela foi confiscada pela inflação constante para inflar ativos financeiros de grandes corporações."
        },
        {
          tipo: "paragrafo",
          texto: "Em 1971, uma onça de ouro custava 35 dólares. Hoje ela passa de 4.000. Quase 99% do poder de compra da moeda fiduciária evaporou em cinquenta anos. Antes de 1971, um único salário médio de classe média era suficiente para comprar uma casa, sustentar uma família e educar os filhos. Depois de 1971, a necessidade de duas rendas na mesma casa não foi uma escolha moderna de estilo de vida. Foi imposição de sobrevivência."
        },
        {
          tipo: "paragrafo",
          texto: "Mas o preço do papel fiduciário não é apenas contábil. Ele é estético. Quando o dinheiro é lastreado no nada, a preferência temporal da sociedade colapsa. Se o dinheiro perde valor amanhã, não há incentivo para construir algo que dure cem anos. Tudo passa a ser projetado para o próximo trimestre, para o consumo rápido, para o descarte."
        },
        {
          tipo: "topicos",
          itens: [
            "Arquitetura: fachadas ornamentais e detalhes cederam lugar a blocos de concreto cinza, caixas de vidro baratas e paredes de drywall.",
            "Comida: para mascarar o empobrecimento real das famílias, a indústria inundou o supermercado com calorias vazias, xarope de milho subsidiado e óleos hidrogenados baratos. Alimento de verdade virou artigo de luxo.",
            "Corpo: estresse financeiro crônico, postura curvada sobre a tela, privação de sono e pressa invisível. Tudo isso é você sustentando o padrão fiduciário."
          ]
        },
        {
          tipo: "citacao",
          texto: "Você é esteticamente privado porque vive em um ecossistema projetado para ser temporário, barato e descartável."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Se no centro do império o sintoma é o cansaço, na periferia ele é a ruína completa. Nos anos 70, os petrodólares inundaram o mercado de crédito internacional. O regime militar brasileiro, seduzido pelo dinheiro fácil, tomou empréstimos massivos para financiar o chamado Milagre Econômico."
        },
        {
          tipo: "paragrafo",
          texto: "O erro foi indexar a dívida à taxa flutuante da Libor, a taxa de juros de referência que os grandes bancos globais usavam para emprestar dinheiro entre si em Londres. Na prática, o Brasil concordou em pagar um juro que flutuaria de acordo com o humor do mercado financeiro internacional controlado por eles."
        },
        {
          tipo: "paragrafo",
          texto: "Em agosto de 1979, Paul Volcker, o mesmo economista que estava na sala de Camp David em 1971, assume o Federal Reserve e eleva os juros americanos a inéditos 20% para conter a própria inflação. O Brasil colapsou instantaneamente. A dívida explodiu. O crédito internacional secou para toda a América Latina."
        },
        {
          tipo: "topicos",
          itens: [
            "Década Perdida: hiperinflação crônica e estatização da dívida privada.",
            "Plano Cruzado, 1986: congelamento de preços e desabastecimento generalizado.",
            "Plano Bresser, 1987: falha em conter a escalada.",
            "Plano Verão, 1989: tentativa de congelar o vento enquanto a inflação mensal batia 80%."
          ]
        },
        {
          tipo: "destaque",
          texto: "Uma decisão tomada em uma colina de Maryland em 1971 ditou a falência, a fome e o desenho de toda a política interna do Brasil nos trinta anos seguintes."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "1971 nunca foi desfeito. O sistema de moeda fiduciária não é um erro técnico que um bom economista vai corrigir na próxima eleição. Ele é uma ferramenta de extração contínua. O mesmo mecanismo que quebrou o mundo há cinquenta anos continua operando hoje, decidindo silenciosamente a viabilidade do seu suor."
        },
        {
          tipo: "paragrafo",
          texto: "O Verme não finge neutralidade aqui: isso foi um monopólio de poder absoluto. Não existe solução mágica, não existe curso que te salve, nem a promessa ingênua de que comprar ouro agora conserta o mundo a tempo para a sua geração. Existe apenas o registro lúcido do sistema."
        },
        {
          tipo: "paragrafo",
          texto: "Seja Verme."
        }
      ],
      en: [
        {
          tipo: "citacao",
          texto: "The dollar is our currency, but it is your problem."
        },
        {
          tipo: "paragrafo",
          texto: "There is an exact date when your money began to lose value. It was not ordinary inflation. It was not bad luck. It was not the market. It was a decision made at Camp David, an isolated presidential compound in the woods of Maryland, far from any public oversight, on August 13, 1971."
        },
        {
          tipo: "paragrafo",
          texto: "From that moment on, your salary, your savings and your effort began melting slowly, every single day, without you noticing. That is why you work hard, live tight, and still watch the money vanish at the end of the month as if your pocket had a hole in it. Worse: that decision was never reversed. It still stands."
        },
        {
          tipo: "destaque",
          texto: "No journalist entered that room. No other nation was consulted. No vote was called. Fifteen men decided the size of your apartment and the quality of what you eat."
        },
        {
          tipo: "paragrafo",
          texto: "This is not a conspiracy theory. It is documented history, and it is the direct origin of why you produce more and live worse."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "To understand the collapse, you must understand how it started. Go back to 1944, Bretton Woods, New Hampshire. A world destroyed by war decides it needs a stable financial anchor. The solution: the American dollar fixed at 35 dollars per ounce of gold, and every other currency on the planet fixed to the dollar."
        },
        {
          tipo: "paragrafo",
          texto: "The man who designed that system was Harry Dexter White. He guaranteed, with the classic arrogance of those who write the rules, that dollar and gold were now exactly the same thing. Years later, intelligence archives revealed that White was a Soviet agent of influence. The architect of modern money worked for the other side. The system was born crooked."
        },
        {
          tipo: "topicos",
          itens: [
            "Exorbitant privilege: the United States could print the world reserve currency at almost zero physical cost, while the rest of the planet had to produce real goods to obtain the same green paper.",
            "Triffin dilemma: for world trade to expand, the world needed dollars. For the world to have dollars, the United States had to run permanent deficits.",
            "The flaw: the more paper circulated abroad, the lower the confidence that American vaults held enough physical gold to honor conversion."
          ]
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "In the 1960s the bluff began to crumble. Charles de Gaulle, president of France, realized the dollar was an empty promise. He did not want paper, he wanted the metal. Between 1963 and 1966 France repatriated more than 3,300 tons of physical gold from New York and London back to Paris. It took 44 cargo ship voyages and 129 Air France flights loaded with gold. A silent geopolitical humiliation."
        },
        {
          tipo: "paragrafo",
          texto: "In August 1971, Georges Pompidou sent a warship to the port of New York to retrieve the remaining French deposits. Days later, Great Britain demanded the immediate conversion of 3 billion dollars into gold. Fort Knox was drying up, and the whole world knew it."
        },
        {
          tipo: "paragrafo",
          texto: "We arrive at Camp David, August 13 to 15, 1971. While economists debated the bankruptcy of the empire in the meeting room, Richard Nixon had another concern: he resisted announcing the end of the gold standard on Sunday night because it would interrupt Bonanza, the most popular western series on American television, weeks before his reelection campaign began."
        },
        {
          tipo: "destaque",
          texto: "The ratings of a western mattered more than the financial fate of the planet."
        },
        {
          tipo: "paragrafo",
          texto: "He gave in. On the night of August 15, Nixon went on television and unilaterally suspended the convertibility of the dollar into gold. Bretton Woods died there, replaced by pure fiat paper backed only by armed promises. When Europeans protested, Treasury Secretary John Connally summarized the American philosophy: the dollar is our currency, but it is your problem. That was not an arrogant outburst. It was official doctrine, and it still is."
        },
        {
          tipo: "paragrafo",
          texto: "The chaos that followed was immediate. Nixon tried to contain inflation by decree and froze wages and prices for 90 days. Ranchers refused to send cattle to slaughter because the capped price was below cost. Poultry farmers drowned their own chicks because feeding them under the price ceiling meant instant loss. Supermarkets emptied. Money was now a floating abstraction."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Until 1971, labor productivity and real wages rose hand in hand, in the same proportion. In 1972, one year after the Camp David default, the lines separate forever. You produce far more, technology advanced, efficiency exploded, and your real compensation stagnated."
        },
        {
          tipo: "destaque",
          texto: "The gap between what you produce and what you receive did not vanish into thin air. It was confiscated through constant inflation to inflate the financial assets of large corporations."
        },
        {
          tipo: "paragrafo",
          texto: "In 1971 an ounce of gold cost 35 dollars. Today it exceeds 4,000. Almost 99% of the purchasing power of fiat currency evaporated in fifty years. Before 1971, a single middle class salary was enough to buy a house, support a family and educate children. After 1971, the need for two incomes in the same household was not a modern lifestyle choice. It was a survival requirement."
        },
        {
          tipo: "paragrafo",
          texto: "But the price of fiat paper is not only accounting. It is aesthetic. When money is backed by nothing, the time preference of society collapses. If money loses value tomorrow, there is no incentive to build something meant to last a hundred years. Everything becomes designed for the next quarter, for fast consumption, for disposal."
        },
        {
          tipo: "topicos",
          itens: [
            "Architecture: ornamental facades and detail gave way to gray concrete blocks, cheap glass boxes and drywall.",
            "Food: to mask the real impoverishment of families, industry flooded supermarkets with empty calories, subsidized corn syrup and cheap hydrogenated oils. Real food became a luxury item.",
            "Body: chronic financial stress, a spine curved over a screen, sleep deprivation and invisible haste. All of it is you sustaining the fiat standard."
          ]
        },
        {
          tipo: "citacao",
          texto: "You are aesthetically deprived because you live in an ecosystem designed to be temporary, cheap and disposable."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "If at the center of the empire the symptom is exhaustion, at the periphery it is total ruin. In the 1970s, petrodollars flooded the international credit market. The Brazilian military regime, seduced by easy money, took massive loans to finance the so called Economic Miracle."
        },
        {
          tipo: "paragrafo",
          texto: "The mistake was indexing that debt to the floating Libor rate, the benchmark interest rate global banks used to lend to each other in London. In practice, Brazil agreed to pay interest that would float according to the mood of an international financial market they did not control."
        },
        {
          tipo: "paragrafo",
          texto: "In August 1979, Paul Volcker, the same economist who sat in the Camp David room in 1971, took over the Federal Reserve and raised American rates to an unprecedented 20% to contain domestic inflation. Brazil collapsed instantly. The debt exploded. International credit dried up for all of Latin America."
        },
        {
          tipo: "topicos",
          itens: [
            "The Lost Decade: chronic hyperinflation and nationalization of private debt.",
            "Cruzado Plan, 1986: price freeze and widespread shortages.",
            "Bresser Plan, 1987: failed to contain the escalation.",
            "Verão Plan, 1989: an attempt to freeze the wind while monthly inflation hit 80%."
          ]
        },
        {
          tipo: "destaque",
          texto: "A decision made on a Maryland hill in 1971 dictated the bankruptcy, the hunger and the shape of Brazilian domestic policy for the following thirty years."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "1971 was never undone. The fiat money system is not a technical error that a good economist will fix in the next election. It is a tool of continuous extraction. The same mechanism that broke the world fifty years ago still operates today, silently deciding the viability of your sweat."
        },
        {
          tipo: "paragrafo",
          texto: "The Worm will not fake neutrality here: this was an absolute monopoly of power. There is no magic solution, no course that will save you, no naive promise that buying gold now fixes the world in time for your generation. There is only the lucid record of the system."
        },
        {
          tipo: "paragrafo",
          texto: "Be a Worm."
        }
      ]
    },
    tags: ["capitalismo", "dinheiro", "historia", "inflacao", "geopolitica", "brasil"],
    data: "2026-09-10",
    lastmod: "2026-09-10",
    slug: "1971-o-ano-em-que-o-dinheiro-deixou-de-existir"
  },
  {
    id: "004",
    numero: "FRAGMENTO 004",
    titulo: {
      pt: "O Brasil Nunca Quis Te Educar",
      en: "Brazil Never Wanted to Educate You"
    },
    subtitulo: {
      pt: "Da Prússia de Frederico ao ENEM, dois séculos de obediência em série",
      en: "From Frederick's Prussia to the national exam, two centuries of serial obedience"
    },
    descricao: {
      pt: "A educação estatal brasileira funciona perfeitamente. Só que não para o que disseram a você. Uma leitura do esqueleto prussiano que ainda sustenta a sala de aula.",
      en: "Brazilian state education works perfectly. Just not for what they told you. A reading of the Prussian skeleton still holding up the classroom."
    },
    conteudo: {
      pt: [
        {
          tipo: "citacao",
          texto: "A educação estatal brasileira funciona perfeitamente. Só que não para o que disseram a você."
        },
        {
          tipo: "paragrafo",
          texto: "Pare e se pergunte o que, de fato, é cobrado de um aluno dentro de uma sala de aula. Não é pensar, isso posso te dizer. É permanecer sentado, na fileira certa, no horário certo, absorvendo um conteúdo que ele não escolheu, decidido por alguém que ele nunca vai conhecer, para um exame que vai definir o resto da sua vida."
        },
        {
          tipo: "topicos",
          itens: [
            "É centralizado: o Ministério da Educação decide o que é ensinado do Oiapoque ao Chuí.",
            "É obrigatório: pais que não matriculam os filhos respondem por abandono intelectual perante a lei.",
            "É uniforme: turmas organizadas por idade, mesmo conteúdo, mesmo ritmo, ano após ano.",
            "É posicional: cadeiras em fileiras, viradas para frente, todas apontando para quem fala."
          ]
        },
        {
          tipo: "paragrafo",
          texto: "Repare no ritual. O sinal toca e o corpo já sabe o que fazer antes de a mente processar. Fila, silêncio, cabeça baixa, caderno aberto. Quem levanta a mão pede permissão para falar. Quem termina antes do previsto espera, sem fazer nada, até o sinal seguinte. Nenhuma dessas regras está escrita em lugar nenhum. Elas são absorvidas antes de qualquer conteúdo formal e permanecem muito depois de qualquer conteúdo ser esquecido."
        },
        {
          tipo: "destaque",
          texto: "Isso não é acidente. É o produto mais bem sucedido do sistema. Não o português, não a matemática. A obediência em si."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Para entender de onde vem esse desenho é preciso atravessar o Atlântico e voltar mais de dois séculos, até a Prússia, região que hoje corresponde ao norte da Alemanha e da Polônia. Por volta de 1700 nasce o Reino da Prússia, sob o comando da Casa dos Hohenzollern, dinastia que produziria príncipes, reis e imperadores por gerações. Antes disso, em 1525, já existia ali um estado embrionário com capital em Königsberg, hoje Kaliningrado, território russo."
        },
        {
          tipo: "paragrafo",
          texto: "Um dos Hohenzollern foi Frederico II, conhecido como Frederico o Grande, que governou entre 1740 e 1786, o reinado mais longo da dinastia. Reorganizou o exército, patrocinou artistas, expandiu território. Em 1740 tomou a Silésia, província próspera que pertencia à Áustria. Maria Teresa formou uma coalizão para retomá la e, em 1756, começou a Guerra dos Sete Anos."
        },
        {
          tipo: "paragrafo",
          texto: "As tropas prussianas eram mais numerosas, mais bem treinadas e mais bem armadas que as dos adversários. Ainda assim perderam batalhas de forma humilhante. Soldados desertavam em massa, fugiam sob fogo, se recusavam a avançar. Preferiam preservar a própria vida a morrer numa guerra de conquista que não era deles. Do ponto de vista de cada um desses homens, a decisão fazia todo sentido."
        },
        {
          tipo: "destaque",
          texto: "Para Frederico, isso não era questão moral. Era problema de engenharia de estado. Um exército cujos soldados pensam primeiro em si mesmos é um exército que falha na hora de morrer pelo rei."
        },
        {
          tipo: "paragrafo",
          texto: "A resposta veio em 1763, logo após o fim da guerra: um decreto real regulando, pela primeira vez de forma sistemática, a educação da população. Ficou conhecido como Sistema Educacional Prussiano e, em poucas gerações, mudaria o mundo inteiro. Antes dele a educação era descentralizada, sem obrigatoriedade, sem currículo único, sem turmas por idade."
        },
        {
          tipo: "topicos",
          itens: [
            "Volksschule, escola do povo: ensino primário obrigatório, oito anos de duração, entrada aos cinco anos, conteúdo definido previamente por especialistas do estado.",
            "Realschule, escola prática: três anos de duração, preparando o aluno para o ensino superior.",
            "Abitur, exame de conclusão: prova nacional única controlando quem tinha acesso à universidade e quem ficava de fora."
          ]
        },
        {
          tipo: "paragrafo",
          texto: "O sistema oferecia educação pública, gratuita e uniforme, piso salarial e formação para professores, financiamento estatal para construção de escolas, currículo predeterminado para cada série e supervisão do conteúdo em sala. No papel, um avanço civilizatório. Na prática, uma linha de produção."
        },
        {
          tipo: "paragrafo",
          texto: "O discurso oficial da época já era o mesmo que se repete até hoje: o estado oferecendo educação de qualidade à população, de graça, para todos. Quem questionava não tinha microfone. Artistas e intelectuais da corte, sempre dispostos a justificar o poder que os sustentava, atribuíam a deserção em massa a um defeito moral do povo, o excesso de individualismo. A solução, para eles, era óbvia: incutir o ideal coletivo antes que a criança tivesse idade para questionar qualquer coisa."
        },
        {
          tipo: "citacao",
          texto: "A batalha havia sido decidida pelo professor primário prussiano."
        },
        {
          tipo: "paragrafo",
          texto: "A frase é de Albrecht von Roon, ministro prussiano da guerra, depois da vitória decisiva sobre o exército austríaco em Königgrätz, 1866. Não era retórica de guerra. Era relatório de eficácia. Um sistema que produz em série cidadãos obedientes e dispostos ao sacrifício produz também soldados que não desertam."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "O modelo se espalhou. No século 19 a maior parte da Europa já o havia copiado. Nos Estados Unidos, reformadores como Horace Mann levaram o mesmo desenho para o outro lado do oceano, com outro nome e o mesmo esqueleto prussiano. No Brasil, a implantação começou ainda no fim do período imperial e se consolidou ao longo da República."
        },
        {
          tipo: "topicos",
          itens: [
            "O ensino fundamental brasileiro ocupa o lugar exato da Volksschule.",
            "O ensino médio ocupa o lugar da Realschule.",
            "O ENEM, controlado pelo Ministério da Educação, ocupa o lugar do Abitur, decidindo quem entra e quem fica de fora do ensino superior."
          ]
        },
        {
          tipo: "paragrafo",
          texto: "E os números confirmam a engrenagem, não a intenção. Segundo o Saeb 2023, avaliação do Sistema de Avaliação da Educação Básica conduzida pelo INEP e pelo MEC, apenas 7,7% dos estudantes brasileiros atingiram nível de aprendizagem adequado em português e matemática, índice estatisticamente estagnado desde 2021."
        },
        {
          tipo: "paragrafo",
          texto: "Entre 2007 e 2020, segundo dados do INEP, a evasão no ensino fundamental caiu de 5% para 2,2%, graças à política de progressão continuada. O aluno pode avançar de série mesmo sem atingir o conteúdo mínimo necessário. O fluxo melhora, o aprendizado não."
        },
        {
          tipo: "paragrafo",
          texto: "Segundo o IBGE, no módulo Educação da Pnad Contínua, aproximadamente 9 milhões de brasileiros entre 14 e 29 anos não completaram o ensino médio, por abandono ou por nunca terem frequentado a escola. Apenas 30% da faixa de 18 a 24 anos chega ao ensino superior, e desses 57% evadem antes de concluir o curso."
        },
        {
          tipo: "destaque",
          texto: "Aprova mais, ensina menos. Isso não é falha de sistema. É o sistema funcionando exatamente como foi desenhado."
        },
        {
          tipo: "paragrafo",
          texto: "E o mais incrível é que o esqueleto é o mesmo na escola particular e na pública. A Base Nacional Comum Curricular é obrigatória para toda a rede. O professor que dá aula na escola particular passou pela mesma formação, pelo mesmo funil de licenciatura, e sua competência é medida pelo mesmo indicador: o desempenho dos alunos no exame nacional."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "O sistema de educação estatal trata o aluno como instrumento a ser moldado, não como mente a ser formada. Isso não é acidente de percurso. É projeto cumprido, dois séculos e um oceano de distância depois."
        },
        {
          tipo: "paragrafo",
          texto: "Quando um jovem brasileiro termina o ensino médio sem conseguir interpretar um texto simples ou resolver uma equação básica, ele não fracassou sozinho. Ele passou, com sucesso, pelo funil desenhado numa guerra da qual nunca ouviu falar, por um rei que nunca vai conhecer, num idioma que nunca vai ler. E vai carregar esse resultado como se fosse mérito ou culpa pessoal."
        },
        {
          tipo: "citacao",
          texto: "Ninguém vai mencionar Frederico. Ninguém vai mencionar a Prússia. O sistema que o formou é o mesmo sistema que vai levá lo ao fracasso."
        },
        {
          tipo: "paragrafo",
          texto: "O Verme não recomenda solução. Não é essa a sua função. Ele observa o ciclo se repetir, geração após geração, matrícula após matrícula, e registra apenas isto: o sistema funciona. Só não é para o objetivo que disseram a você."
        },
        {
          tipo: "paragrafo",
          texto: "Seja Verme."
        }
      ],
      en: [
        {
          tipo: "citacao",
          texto: "Brazilian state education works perfectly. Just not for what they told you."
        },
        {
          tipo: "paragrafo",
          texto: "Stop and ask what is actually demanded of a student inside a classroom. Not thinking, that much I can tell you. It is staying seated, in the right row, at the right hour, absorbing content they did not choose, decided by someone they will never meet, for an exam that will define the rest of their life."
        },
        {
          tipo: "topicos",
          itens: [
            "It is centralized: the Ministry of Education decides what is taught across the entire country.",
            "It is compulsory: parents who do not enroll their children answer for intellectual abandonment before the law.",
            "It is uniform: classes organized by age, same content, same pace, year after year.",
            "It is positional: chairs in rows, facing forward, all pointing at whoever speaks."
          ]
        },
        {
          tipo: "paragrafo",
          texto: "Notice the ritual. The bell rings and the body knows what to do before the mind processes it. Line up, silence, head down, notebook open. Whoever raises a hand asks permission to speak. Whoever finishes early waits, doing nothing, until the next bell. None of these rules is written anywhere. They are absorbed before any formal content and remain long after any content is forgotten."
        },
        {
          tipo: "destaque",
          texto: "This is no accident. It is the most successful product of the system. Not language, not mathematics. Obedience itself."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "To understand where this design comes from you must cross the Atlantic and go back more than two centuries, to Prussia, a region corresponding today to northern Germany and Poland. Around 1700 the Kingdom of Prussia is born under the House of Hohenzollern, a dynasty that would produce princes, kings and emperors for generations. Before that, in 1525, an embryonic state already existed there with its capital in Königsberg, today Kaliningrad, Russian territory."
        },
        {
          tipo: "paragrafo",
          texto: "One of the Hohenzollerns was Frederick II, known as Frederick the Great, who ruled from 1740 to 1786, the longest reign of the dynasty. He reorganized the army, sponsored artists, expanded territory. In 1740 he seized Silesia, a prosperous province belonging to Austria. Maria Theresa formed a coalition to take it back and in 1756 the Seven Years War began."
        },
        {
          tipo: "paragrafo",
          texto: "Prussian troops were more numerous, better trained and better armed than their opponents. They still lost battles humiliatingly. Soldiers deserted in mass, fled under fire, refused to advance. They preferred preserving their own lives to dying in a war of conquest that was not theirs. From the point of view of each of those men, the decision made complete sense."
        },
        {
          tipo: "destaque",
          texto: "For Frederick this was not a moral question. It was a problem of state engineering. An army whose soldiers think of themselves first is an army that fails at the moment of dying for the king."
        },
        {
          tipo: "paragrafo",
          texto: "The answer came in 1763, right after the war ended: a royal decree regulating, systematically for the first time, the education of the population. It became known as the Prussian Educational System and within a few generations it would change the entire world. Before it, education was decentralized, not compulsory, with no single curriculum and no age based classes."
        },
        {
          tipo: "topicos",
          itens: [
            "Volksschule, school of the people: compulsory primary education, eight years, entry at age five, content defined in advance by state specialists.",
            "Realschule, practical school: three years, preparing the student for higher education.",
            "Abitur, completion exam: a single national test controlling who reached university and who stayed out."
          ]
        },
        {
          tipo: "paragrafo",
          texto: "The system offered public, free and uniform education, a wage floor and training for teachers, state funding for school buildings, a predetermined curriculum for each grade and supervision of classroom content. On paper, a civilizational advance. In practice, a production line."
        },
        {
          tipo: "paragrafo",
          texto: "The official discourse of the time was already the one repeated today: the state offering quality education to the population, free, for everyone. Those who questioned it had no microphone. Court artists and intellectuals, always willing to justify the power that sustained them, attributed mass desertion to a moral defect of the people, an excess of individualism. The solution, for them, was obvious: instill the collective ideal before the child was old enough to question anything."
        },
        {
          tipo: "citacao",
          texto: "The battle had been decided by the Prussian primary school teacher."
        },
        {
          tipo: "paragrafo",
          texto: "The phrase belongs to Albrecht von Roon, Prussian minister of war, after the decisive victory over the Austrian army at Königgrätz in 1866. It was not war rhetoric. It was an effectiveness report. A system that mass produces obedient citizens willing to sacrifice also produces soldiers who do not desert."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "The model spread. By the 19th century most of Europe had copied it. In the United States, reformers such as Horace Mann carried the same design across the ocean, under another name and with the same Prussian skeleton. In Brazil, implementation began at the end of the imperial period and consolidated throughout the Republic."
        },
        {
          tipo: "topicos",
          itens: [
            "Brazilian primary education occupies the exact place of the Volksschule.",
            "Secondary education occupies the place of the Realschule.",
            "The national exam, controlled by the Ministry of Education, occupies the place of the Abitur, deciding who enters higher education and who stays out."
          ]
        },
        {
          tipo: "paragrafo",
          texto: "And the numbers confirm the mechanism, not the intention. According to Saeb 2023, the national basic education assessment conducted by INEP and the Ministry of Education, only 7.7% of Brazilian students reached an adequate learning level in language and mathematics, a figure statistically stagnant since 2021."
        },
        {
          tipo: "paragrafo",
          texto: "Between 2007 and 2020, according to INEP data, dropout in primary education fell from 5% to 2.2%, thanks to the continued progression policy. A student can advance grades without reaching the minimum required content. The flow improves, the learning does not."
        },
        {
          tipo: "paragrafo",
          texto: "According to IBGE, in the Education module of the Pnad Contínua survey, roughly 9 million Brazilians between 14 and 29 did not complete secondary education, either by dropping out or never attending. Only 30% of those aged 18 to 24 reach higher education, and of those 57% drop out before finishing."
        },
        {
          tipo: "destaque",
          texto: "Passes more, teaches less. This is not a system failure. It is the system working exactly as designed."
        },
        {
          tipo: "paragrafo",
          texto: "And the most striking part is that the skeleton is the same in private and public schools. The national curriculum base is mandatory for the entire network. The teacher in the private school went through the same training, the same licensing funnel, and their competence is measured by the same indicator: student performance on the national exam."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "State education treats the student as an instrument to be shaped, not a mind to be formed. That is not an accident along the way. It is a project fulfilled, two centuries and an ocean later."
        },
        {
          tipo: "paragrafo",
          texto: "When a young Brazilian finishes secondary school unable to interpret a simple text or solve a basic equation, he did not fail alone. He passed, successfully, through a funnel designed in a war he never heard of, by a king he will never meet, in a language he will never read. And he will carry that result as if it were personal merit or personal guilt."
        },
        {
          tipo: "citacao",
          texto: "No one will mention Frederick. No one will mention Prussia. The system that formed him is the same system that will lead him to failure."
        },
        {
          tipo: "paragrafo",
          texto: "The Worm recommends no solution. That is not its function. It watches the cycle repeat, generation after generation, enrollment after enrollment, and records only this: the system works. Just not for the purpose they told you."
        },
        {
          tipo: "paragrafo",
          texto: "Be a Worm."
        }
      ]
    },
    tags: ["educacao", "obediencia", "historia", "brasil", "controle"],
    data: "2026-09-10",
    lastmod: "2026-09-10",
    slug: "o-brasil-nunca-quis-te-educar"
  },
  {
    id: "005",
    numero: "FRAGMENTO 005",
    titulo: {
      pt: "Seis de Cada Dez Não Sabem Ler",
      en: "Six Out of Ten Cannot Read"
    },
    subtitulo: {
      pt: "Analfabetismo funcional como ferramenta silenciosa de controle",
      en: "Functional illiteracy as a silent tool of control"
    },
    descricao: {
      pt: "Ler não é a mesma coisa que entender. E é aí que o sistema falha em silêncio. O que o analfabetismo funcional custa na vida real, e por que ele nunca muda.",
      en: "Reading is not the same as understanding. That is where the system fails in silence. What functional illiteracy costs in real life, and why it never changes."
    },
    conteudo: {
      pt: [
        {
          tipo: "citacao",
          texto: "Eles podem ter certificado, diploma, cursos e tudo mais. Mas ler não é a mesma coisa que entender."
        },
        {
          tipo: "paragrafo",
          texto: "Seis em cada dez brasileiros não conseguem ler de verdade. E é aí que o sistema falha em silêncio. Existe uma pesquisa brasileira que mede exatamente isso: não se você aprendeu a matéria da escola, mas se você consegue usar essa matéria para resolver um problema do dia a dia."
        },
        {
          tipo: "destaque",
          texto: "Você pode ter feito academia a vida inteira. Mas se, na hora de carregar uma sacola pesada, o braço não aguenta, de que adiantou todo o treino?"
        },
        {
          tipo: "paragrafo",
          texto: "A escola te deu o treino. A pergunta que fica é se esse treino funciona fora da sala de aula."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "A pesquisa se chama Indicador de Alfabetismo Funcional, edição de 2024, e divide o Brasil em cinco grupos."
        },
        {
          tipo: "topicos",
          itens: [
            "7 em cada 100 não conseguem nem ler uma placa de rua inteira. Uma letra sozinha já é difícil de identificar.",
            "22 em cada 100 conseguem ler uma frase curta, mas se perdem se o texto tiver mais de duas linhas.",
            "36 em cada 100 leem uma bula simples e entendem o básico, mas travam num contrato de aluguel, num boleto com juros ou numa notícia mais longa.",
            "Somando: 65 em cada 100 brasileiros não conseguem entender direito um texto um pouco mais complexo que o normal.",
            "Só 10 em cada 100 leem, entendem e ainda conseguem desconfiar do que estão lendo."
          ]
        },
        {
          tipo: "citacao",
          texto: "Só 10. Esse é o tamanho real do país que consegue questionar o que lê."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Pensa comigo. Alguém te oferece um empréstimo fácil, parcelado. Só que o contrato tem juros escondidos no meio do texto, multas, seguro e o pacote completo. Se você não entende o que está escrito, você assina sem saber no que está se metendo."
        },
        {
          tipo: "paragrafo",
          texto: "Pensa no jogo de aposta que promete dinheiro fácil. O aplicativo explica as regras num texto complicado de propósito. Quem não entende esse texto sabe que está jogando e sabe que corre risco, mas não enxerga a falácia do apostador: o cérebro insiste que agora vai, que depois de tanta perda a sorte tem que virar. Mas cada jogada é independente da anterior, a matemática não sabe o que aconteceu antes."
        },
        {
          tipo: "paragrafo",
          texto: "E mesmo quando a chance parece quase igual, algo como 51 contra 49, quanto mais vezes você joga mais essa diferença pequena vira sentença. Existe nome para isso: ruína do apostador, o teorema que prova que, jogando o suficiente, todo mundo quebra. É só a casa cobrando a vantagem dela, jogada após jogada, até o dinheiro acabar."
        },
        {
          tipo: "topicos",
          itens: [
            "Exame de sangue: os números vêm com tabela de referência ao lado, e mais da metade dos brasileiros não sabe dizer se o resultado é bom ou ruim.",
            "Áudio de WhatsApp: trinta segundos em tom de urgência passando de grupo em grupo. Quem não sabe ler direito também não sabe desconfiar direito.",
            "Bula de remédio: quantos comprimidos, de quantas em quantas horas, o que não pode misturar. Quem entende errado toma errado, e às vezes isso não dá segunda chance.",
            "Multa ou intimação judicial: termo técnico, prazo curto. Se você não entende, o prazo passa e o problema cresce.",
            "Vaga de emprego: o anúncio pede boa comunicação, proatividade, visão sistêmica. Quem nunca aprendeu a decodificar esse tipo de texto perde a vaga antes da entrevista."
          ]
        },
        {
          tipo: "destaque",
          texto: "Isso não é falta de inteligência. É falta de ferramenta. E essa ferramenta devia ter sido entregue na escola, antes dos dez anos de idade. E não foi."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "E o pior: mesmo com mais gente estudando mais anos nos últimos vinte e três anos, o topo não cresceu. O grupo que lê e pensa direito continua do mesmo tamanho de duas décadas atrás. O sistema até tirou gente do fundo do poço, mas não formou mais gente capaz de pensar sozinha."
        },
        {
          tipo: "paragrafo",
          texto: "E isso não é acidente. É um sistema que aprendeu, há muito tempo, que é mais fácil de controlar quando o povo lê pouco ou não lê."
        },
        {
          tipo: "paragrafo",
          texto: "Lá em mil e quinhentos, os padres jesuítas chegaram querendo ensinar os povos indígenas a ler e escrever. O colono português não deixou. Não porque discordasse da religião, mas porque um índio que sabe ler é um índio mais difícil de escravizar. Ignorância virou ferramenta de controle antes de virar consequência de abandono."
        },
        {
          tipo: "paragrafo",
          texto: "Mil oitocentos e oitenta e oito: a escravidão acaba. Milhões de pessoas libertas e nenhum plano para ensinar essa gente a ler. Livre no papel, presa na ignorância."
        },
        {
          tipo: "paragrafo",
          texto: "Nos anos sessenta, um método novo ensinava gente pobre a ler em semanas. Funcionou tão bem que, quando veio o período militar de 1964, o programa foi encerrado e o criador do método foi preso e expulso do país. Ensinar gente pobre a ler rápido demais incomodou alguém."
        },
        {
          tipo: "citacao",
          texto: "Muda o século, o mecanismo é o mesmo: quem não entende o próprio contrato não questiona o próprio contrato."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Hoje ninguém precisa proibir nada. Basta não investir. Falta escola boa, falta professor, falta merenda, falta estrutura. E enquanto isso falta, tem família que tira o filho da escola cedo para trabalhar, porque o dinheiro falta em casa e as contas não fecham."
        },
        {
          tipo: "paragrafo",
          texto: "Não existe solução fácil para isso. Quem promete resolver rápido está te enganando. O que existe é isso: uma população inteira vivendo dentro de um sistema, sem conseguir ler as regras do jogo."
        },
        {
          tipo: "destaque",
          texto: "E a opinião do Verme? Não interessa se você entende ou não, se sabe ler ou não. De qualquer lado que você esteja, o sistema segue de pé, do mesmo jeito de sempre."
        },
        {
          tipo: "paragrafo",
          texto: "Seja Verme."
        }
      ],
      en: [
        {
          tipo: "citacao",
          texto: "They may hold certificates, diplomas, courses and everything else. But reading is not the same as understanding."
        },
        {
          tipo: "paragrafo",
          texto: "Six out of ten Brazilians cannot truly read. That is where the system fails in silence. There is a Brazilian survey measuring exactly this: not whether you learned the school subject, but whether you can use that subject to solve an everyday problem."
        },
        {
          tipo: "destaque",
          texto: "You may have trained at the gym your whole life. But if your arm gives out when carrying a heavy bag of groceries, what was all that training for?"
        },
        {
          tipo: "paragrafo",
          texto: "School gave you the training. The question is whether that training works outside the classroom."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "The survey is the Functional Literacy Indicator, 2024 edition, and it splits Brazil into five groups."
        },
        {
          tipo: "topicos",
          itens: [
            "7 out of 100 cannot even read a full street sign. A single letter is already hard to identify.",
            "22 out of 100 can read a short sentence but get lost if the text runs more than two lines.",
            "36 out of 100 read a simple medicine leaflet and grasp the basics, but freeze at a rental contract, a bill with interest or a longer news article.",
            "Adding it up: 65 out of 100 Brazilians cannot properly understand a text slightly more complex than usual.",
            "Only 10 out of 100 read, understand and are still able to doubt what they are reading."
          ]
        },
        {
          tipo: "citacao",
          texto: "Only 10. That is the real size of the country able to question what it reads."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Think about it. Someone offers you an easy loan in installments. Except the contract hides interest in the middle of the text, plus penalties, insurance and the full package. If you do not understand what is written, you sign without knowing what you are getting into."
        },
        {
          tipo: "paragrafo",
          texto: "Think about the betting app promising easy money. It explains the rules in a text made complicated on purpose. Those who cannot read it know they are gambling and know there is risk, but do not see the gambler fallacy: the brain insists that this time it will work, that after so many losses luck must turn. But each round is independent of the previous one. Mathematics does not know what happened before."
        },
        {
          tipo: "paragrafo",
          texto: "And even when the odds look almost even, something like 51 against 49, the more you play the more that small difference becomes a sentence. There is a name for it: gambler ruin, the theorem proving that, played long enough, everyone breaks. It is just the house collecting its edge, round after round, until the money is gone."
        },
        {
          tipo: "topicos",
          itens: [
            "Blood test: the numbers come with a reference table beside them, and more than half of Brazilians cannot say whether the result is good or bad.",
            "WhatsApp audio: thirty seconds of urgency passing from group to group. Those who cannot read well cannot doubt well either.",
            "Medicine leaflet: how many pills, how many hours apart, what cannot be mixed. Misreading it means taking it wrong, and sometimes there is no second chance.",
            "Traffic fine or court summons: technical terms, short deadline. If you do not understand, the deadline passes and the problem grows.",
            "Job posting: it asks for good communication, proactivity, systemic vision. Those who never learned to decode that kind of text lose the job before the interview."
          ]
        },
        {
          tipo: "destaque",
          texto: "This is not a lack of intelligence. It is a lack of tools. And that tool should have been delivered at school, before the age of ten. It was not."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Worse: even with more people studying for more years over the last twenty three years, the top did not grow. The group that reads and thinks properly is the same size it was two decades ago. The system pulled people out of the bottom, but did not produce more people able to think on their own."
        },
        {
          tipo: "paragrafo",
          texto: "And that is no accident. It is a system that learned, long ago, that it is easier to control when the population reads little or not at all."
        },
        {
          tipo: "paragrafo",
          texto: "Back in the 1500s, Jesuit priests arrived wanting to teach indigenous peoples to read and write. The Portuguese colonist did not allow it. Not out of religious disagreement, but because a literate native is a native harder to enslave. Ignorance became a tool of control before becoming a consequence of neglect."
        },
        {
          tipo: "paragrafo",
          texto: "1888: slavery ends. Millions of freed people and no plan to teach them to read. Free on paper, imprisoned in ignorance."
        },
        {
          tipo: "paragrafo",
          texto: "In the 1960s a new method taught poor people to read within weeks. It worked so well that, when the military period arrived in 1964, the program was shut down and the creator of the method was arrested and expelled from the country. Teaching poor people to read too fast bothered someone."
        },
        {
          tipo: "citacao",
          texto: "The century changes, the mechanism does not: those who cannot understand their own contract never question their own contract."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Today no one needs to forbid anything. It is enough not to invest. Missing schools, missing teachers, missing meals, missing structure. And while that is missing, families pull children out of school early to work, because money is short at home and the bills do not close."
        },
        {
          tipo: "paragrafo",
          texto: "There is no easy solution. Whoever promises a fast fix is deceiving you. What exists is this: an entire population living inside a system, unable to read the rules of the game."
        },
        {
          tipo: "destaque",
          texto: "And the Worm's opinion? It does not matter whether you understand or not, whether you can read or not. Whichever side you are on, the system stands, exactly as always."
        },
        {
          tipo: "paragrafo",
          texto: "Be a Worm."
        }
      ]
    },
    tags: ["educacao", "analfabetismo", "brasil", "controle", "desigualdade"],
    data: "2026-09-10",
    lastmod: "2026-09-10",
    slug: "seis-de-cada-dez-nao-sabem-ler"
  },
  {
    id: "006",
    numero: "FRAGMENTO 006",
    titulo: {
      pt: "Não Te Odeiam Por Ser Diferente",
      en: "They Do Not Hate You for Being Different"
    },
    subtitulo: {
      pt: "Te odeiam porque você prova que talento existe",
      en: "They hate you because you prove that talent exists"
    },
    descricao: {
      pt: "Se talento existe, desigualdade existe. E se desigualdade existe, a mentira de que todo mundo tem a mesma chance desmorona na frente de quem menos quer ver isso desmoronar.",
      en: "If talent exists, inequality exists. And if inequality exists, the lie that everyone has the same chance collapses in front of those who least want to see it collapse."
    },
    conteudo: {
      pt: [
        {
          tipo: "citacao",
          texto: "As pessoas não te odeiam por ser diferente. Te odeiam porque você prova que talento existe."
        },
        {
          tipo: "paragrafo",
          texto: "Se talento existe, desigualdade existe. E se desigualdade existe, a mentira de que todo mundo é igual, de que todo mundo tem a mesma chance, desmorona na frente de quem menos quer ver isso desmoronar."
        },
        {
          tipo: "paragrafo",
          texto: "Você já sentiu que quanto melhor você fica em alguma coisa, mais gente aparece querendo te puxar de volta para o meio da fila? Não é ciúme pessoal, não é implicância isolada. É padrão. Acontece na escola, no trabalho, dentro da própria família, entre amigos que juravam torcer por você."
        },
        {
          tipo: "destaque",
          texto: "A reação nunca vem só de cima. Vem de todas as direções ao mesmo tempo, inclusive de dentro do grupo que deveria estar na sua torcida. Isso não é paranoia. É a estrutura reagindo em bloco a qualquer coisa que ameace o próprio equilíbrio."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Durante muito tempo o sistema foi seletivo. Reconhecia quem tinha talento e servia bem, recrutava, promovia, dava vantagem. Não por bondade, por utilidade. Um sonhador domesticado, disposto a servir dentro das regras, sempre foi ativo valioso. O problema nunca foi o talento em si, foi o talento que se recusa a servir."
        },
        {
          tipo: "paragrafo",
          texto: "Só que algo mudou. A engrenagem que antes selecionava agora nivela. Em vez de separar quem se destaca para usar a favor da estrutura, o movimento atual empurra todo mundo para baixo, para a mesma média. Porque um sonhador, mesmo o mais discreto, é prova viva de que desigualdade de capacidade existe, e essa prova incomoda mais do que qualquer rebeldia institucional."
        },
        {
          tipo: "citacao",
          texto: "Não dá mais para usar o sonhador. Agora é mais seguro apagar ele."
        },
        {
          tipo: "topicos",
          itens: [
            "Explica por que sistemas educacionais que antes separavam os mais capazes em trilhas avançadas foram esvaziados ou descontinuados.",
            "Explica por que qualquer proposta de reconhecer mérito individual hoje é recebida com desconfiança automática.",
            "Nivelamento não é sobre justiça. É sobre reduzir o número de gente capaz de perceber que existe alternativa ao padrão imposto."
          ]
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Repara num padrão cruel e repetitivo. Quem foi humilhado quando jovem, ridicularizado por sonhar demais, empurrado de volta para a linha, cresce e vira, sem perceber, o algoz da geração seguinte. A pessoa que sofreu o ritual de humilhação não rompe o ciclo. Reproduz o ciclo, achando que agora chegou a vez dela de aplicar a mesma dose que recebeu."
        },
        {
          tipo: "paragrafo",
          texto: "Isso não exige vilão consciente, exige só memória curta. Alguém que foi chamado de fracassado por sonhar grande, dez anos depois, chama o mais novo de frágil demais, de mimado, de incapaz de aguentar o que ela aguentou. É transferência de dor disfarçada de conselho de vida. E funciona exatamente porque parece experiência, não maldade."
        },
        {
          tipo: "destaque",
          texto: "O ciclo não sobrevive por maldade coordenada. Sobrevive porque cada geração confunde a própria cicatriz com ensinamento válido."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Existe um exemplo histórico verificável desse mecanismo em escala maior. No início do século vinte, um engenheiro chamado Nikola Tesla trabalhava em projetos de transmissão de energia mais barata e mais acessível, pensada para levar energia a longas distâncias sem depender de rede fechada e fios. O financiamento foi cortado quando ficou claro que energia barata e sem controle centralizado não tinha modelo de lucro para quem bancava o projeto. O trabalho parou."
        },
        {
          tipo: "paragrafo",
          texto: "Parte do reconhecimento foi disputado, parte foi apagado da memória popular em favor de nomes mais alinhados ao modelo de negócio vencedor da época. Não é teoria, é registro histórico. Uma ideia que ameaçava o modelo de escassez perdeu financiamento antes de perder validade técnica."
        },
        {
          tipo: "paragrafo",
          texto: "Repara na sequência exata desse tipo de caso, porque ela se repete com outros nomes. Primeiro vem o entusiasmo inicial, o investidor interessado, a cobertura favorável. Depois vem a pergunta incômoda sobre quem lucra se essa ideia se espalhar sem controle. Se a resposta for ninguém que já está financiando o projeto, o dinheiro seca rápido e a narrativa pública muda de visionário para excêntrico, de gênio incompreendido para caso perdido."
        },
        {
          tipo: "citacao",
          texto: "A mudança de rótulo não acompanha mudança de mérito técnico. Acompanha mudança de interesse de quem controla o capital."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Repara na direção que as regras tomaram ao longo do tempo. Cada vez mais licença, cada vez mais autorização, cada vez mais etapa burocrática para fazer qualquer coisa por conta própria. Não é excesso de zelo, é redução deliberada de margem de manobra. Quanto menos você resolve sozinho, mais você depende do sistema para sobreviver, e dependência é a forma mais eficiente de controle que existe, mais eficiente até que vigilância direta."
        },
        {
          tipo: "paragrafo",
          texto: "Escassez nem sempre é falta real de recurso. Às vezes é falta de permissão para acessar recurso que existe. Pensa em quantas coisas hoje exigem autorização prévia que, há poucas décadas, não exigiam nada além de disposição para fazer. Construir, produzir, vender, trocar, criar. Cada camada nova de regra tem justificativa razoável isolada, mas o efeito acumulado é sempre o mesmo: menos gente resolvendo problema sozinha, mais gente dependendo de intermediário autorizado."
        },
        {
          tipo: "destaque",
          texto: "Regra isolada parece proteção. Regra acumulada, sistemática, ao longo de décadas, vira coleira."
        },
        {
          tipo: "paragrafo",
          texto: "Repara também em outro sintoma, mais silencioso. Estética, moda e comportamento coletivo pararam de mudar na velocidade que mudavam antes. Década após década a diferença ficava óbvia de longe. Agora tudo parece continuação prolongada da mesma década, do mesmo padrão visual, do mesmo comportamento de manada."
        },
        {
          tipo: "paragrafo",
          texto: "Isso não é coincidência de gosto popular. É sintoma direto de menos gente sonhando coisa nova e mais gente repetindo fórmula validada. Quando ousar vira risco social alto demais, a saída segura é copiar o que já existe, e uma sociedade inteira copiando o que já existe para de criar cultura nova. Ninguém decretou isso em lei nenhuma. Foi um ajuste social lento, cumulativo, quase invisível enquanto acontecia."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Chegamos ao fundo do poço desse mecanismo. Sonhar sozinho virou quase tabu. Agora até identidade virou produto de prateleira: você não constrói visão própria, você escolhe um time já pronto para vestir, um rótulo, uma bandeira, um grupo que promete pertencimento em troca de conformidade."
        },
        {
          tipo: "citacao",
          texto: "Sonhar deu lugar a torcer por time. E torcer por time exige zero risco, zero originalidade, zero ameaça real à estrutura."
        },
        {
          tipo: "paragrafo",
          texto: "Quem lucra com essa lógica raramente está tentando mudar alguma coisa de verdade. Está vendendo pertencimento embalado, cobrando entrada simbólica, monetizando a sua necessidade básica de fazer parte de algo maior que você. Isso não é organização em torno de causa. É gestão de audiência disfarçada de comunidade, e o disfarce funciona porque explora um vazio real, a solidão de quem parou de sonhar sozinho."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Mas o obstáculo mais eficiente nunca foi só o sistema. Foi quem está perto de você. O amigo que ri do seu plano antes mesmo de ouvir o plano inteiro. O parente que lembra, toda vez, de todas as vezes que algo não deu certo. A pessoa que jura estar do seu lado, mas nunca comemora de verdade quando você avança."
        },
        {
          tipo: "paragrafo",
          texto: "Chama isso pelo nome certo: sabotagem íntima. É mais eficiente que qualquer instituição, porque vem embalada em afeto, em preocupação genuína, em eu só não quero que você se machuque. O sistema você reconhece de longe, tem nome, tem prédio, tem crachá. Sabotagem íntima não tem nenhum desses sinais, e por isso atravessa sua defesa sem esforço."
        },
        {
          tipo: "paragrafo",
          texto: "Quem sabota sonho alheio raramente é vilão consciente. É produto do mesmo sistema, preso na própria versão nivelada da vida. Quando alguém vê outra pessoa perto tentando algo diferente, e essa tentativa dá certo, isso não é inspiração automática. Para muita gente é confronto direto com a própria escolha de nunca ter tentado. É mais fácil desconfiar do sucesso alheio do que admitir a própria acomodação."
        },
        {
          tipo: "destaque",
          texto: "Ressentimento alheio não é veredito sobre o seu valor. É retrato do lugar onde quem ressente ainda está preso."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "O sistema odeia o diferente e odeia o sonhador, e não por acidente, não por exagero de quem se sente perseguido. Odeia porque diferença e sonho, juntos, são a prova mais concreta de que o mundo poderia ser menos escasso, menos nivelado, menos controlado do que é hoje."
        },
        {
          tipo: "paragrafo",
          texto: "Cada sonhador neutralizado é uma confirmação a mais de que a estrutura ainda funciona. Cada sonhador que escapa da neutralização é rachadura visível nessa mesma estrutura, e rachadura visível assusta muito mais gente do que rebeldia barulhenta jamais assustou."
        },
        {
          tipo: "citacao",
          texto: "Você não é tratado como ameaça apesar de ser bom no que faz. É tratado como ameaça exatamente por isso."
        },
        {
          tipo: "paragrafo",
          texto: "Abundância, talento, diferença e sonho não vão ser entregues de graça, porque quem administra escassez sabe exatamente o que perde no dia em que parar de administrar. Isso não é motivo para desistir, e também não é motivo para esperar reconhecimento justo de quem se beneficia da sua neutralização. É só a regra do jogo, sem versão suavizada. Saber disso com antecedência não elimina o custo. Só tira a surpresa."
        },
        {
          tipo: "paragrafo",
          texto: "Seja Verme."
        }
      ],
      en: [
        {
          tipo: "citacao",
          texto: "People do not hate you for being different. They hate you because you prove that talent exists."
        },
        {
          tipo: "paragrafo",
          texto: "If talent exists, inequality exists. And if inequality exists, the lie that everyone is equal, that everyone has the same chance, collapses in front of those who least want to see it collapse."
        },
        {
          tipo: "paragrafo",
          texto: "Have you ever felt that the better you get at something, the more people show up trying to pull you back into the middle of the line? It is not personal jealousy, not isolated pettiness. It is a pattern. It happens at school, at work, inside your own family, among friends who swore they were rooting for you."
        },
        {
          tipo: "destaque",
          texto: "The reaction never comes only from above. It comes from every direction at once, including from inside the group that should be cheering for you. That is not paranoia. It is the structure reacting as a block to anything that threatens its own balance."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "For a long time the system was selective. It recognized those with talent who served well, recruited them, promoted them, gave them advantage. Not out of kindness, out of usefulness. A domesticated dreamer, willing to serve within the rules, was always a valuable asset. The problem was never talent itself, it was talent that refuses to serve."
        },
        {
          tipo: "paragrafo",
          texto: "But something changed. The mechanism that once selected now levels. Instead of separating those who stand out in order to use them, the current movement pushes everyone down to the same average. Because a dreamer, even the most discreet one, is living proof that inequality of capacity exists, and that proof bothers people more than any institutional rebellion ever did."
        },
        {
          tipo: "citacao",
          texto: "The dreamer can no longer be used. Now it is safer to erase him."
        },
        {
          tipo: "topicos",
          itens: [
            "It explains why educational systems that once separated the most capable into advanced tracks were emptied out or discontinued.",
            "It explains why any proposal to recognize individual merit is met today with automatic suspicion.",
            "Leveling is not about justice. It is about reducing the number of people able to notice that an alternative to the imposed standard exists."
          ]
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Notice a cruel and repetitive pattern. Those humiliated when young, ridiculed for dreaming too much, pushed back into line, grow up and become, without noticing, the tormentor of the next generation. The person who suffered the ritual of humiliation does not break the cycle. They reproduce it, believing their turn has come to apply the same dose they received."
        },
        {
          tipo: "paragrafo",
          texto: "This requires no conscious villain, only short memory. Someone called a failure for dreaming big will, ten years later, call the younger one too fragile, too spoiled, incapable of enduring what they endured. It is transferred pain disguised as life advice. And it works precisely because it looks like experience, not malice."
        },
        {
          tipo: "destaque",
          texto: "The cycle does not survive through coordinated malice. It survives because each generation mistakes its own scar for a valid lesson."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "There is a verifiable historical example of this mechanism at a larger scale. In the early twentieth century, an engineer named Nikola Tesla worked on cheaper and more accessible energy transmission, designed to carry power over long distances without depending on a closed grid of wires. Funding was cut when it became clear that cheap energy without centralized control had no profit model for those financing the project. The work stopped."
        },
        {
          tipo: "paragrafo",
          texto: "Part of the recognition was disputed, part was erased from popular memory in favor of names better aligned with the winning business model of the era. This is not theory, it is historical record. An idea that threatened the scarcity model lost funding before it lost technical validity."
        },
        {
          tipo: "paragrafo",
          texto: "Notice the exact sequence of this kind of case, because it repeats under other names. First comes the initial enthusiasm, the interested investor, the favorable coverage. Then comes the uncomfortable question of who profits if the idea spreads without control. If the answer is nobody already funding the project, the money dries up fast and the public narrative shifts from visionary to eccentric, from misunderstood genius to lost cause."
        },
        {
          tipo: "citacao",
          texto: "The change of label does not follow a change in technical merit. It follows a change in the interest of whoever controls the capital."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "Notice the direction rules have taken over time. More licenses, more authorizations, more bureaucratic steps to do anything on your own. It is not excessive caution, it is deliberate reduction of room to maneuver. The less you can solve alone, the more you depend on the system to survive, and dependence is the most efficient form of control there is, more efficient even than direct surveillance."
        },
        {
          tipo: "paragrafo",
          texto: "Scarcity is not always a real lack of resources. Sometimes it is a lack of permission to access resources that exist. Think of how many things today require prior authorization that, a few decades ago, required nothing beyond willingness. Building, producing, selling, trading, creating. Each new layer of rule has a reasonable justification in isolation, but the accumulated effect is always the same: fewer people solving problems alone, more people depending on an authorized intermediary."
        },
        {
          tipo: "destaque",
          texto: "An isolated rule looks like protection. Accumulated, systematic rules across decades become a leash."
        },
        {
          tipo: "paragrafo",
          texto: "Notice another symptom, quieter. Aesthetics, fashion and collective behavior stopped changing at the speed they once did. Decade after decade the difference was obvious from a distance. Now everything looks like a prolonged continuation of the same decade, the same visual pattern, the same herd behavior."
        },
        {
          tipo: "paragrafo",
          texto: "This is not a coincidence of popular taste. It is a direct symptom of fewer people dreaming up something new and more people repeating a validated formula. When daring becomes too high a social risk, the safe exit is copying what already exists, and an entire society copying what already exists stops creating new culture. No one decreed this in any law. It was a slow, cumulative social adjustment, almost invisible while it happened."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "We reach the bottom of this mechanism. Dreaming alone became almost taboo. Now even identity became a shelf product: you do not build your own vision, you pick a ready made team to wear, a label, a flag, a group promising belonging in exchange for conformity."
        },
        {
          tipo: "citacao",
          texto: "Dreaming gave way to cheering for a team. And cheering for a team requires zero risk, zero originality, zero real threat to the structure."
        },
        {
          tipo: "paragrafo",
          texto: "Those who profit from this logic are rarely trying to change anything for real. They are selling packaged belonging, charging a symbolic entry fee, monetizing your basic need to be part of something larger than yourself. That is not organizing around a cause. It is audience management disguised as community, and the disguise works because it exploits a real void, the loneliness of whoever stopped dreaming alone."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "But the most efficient obstacle was never only the system. It was whoever stands close to you. The friend who laughs at your plan before hearing the whole plan. The relative who recalls, every time, every time something went wrong. The person who swears they are on your side but never truly celebrates when you advance."
        },
        {
          tipo: "paragrafo",
          texto: "Call it by its right name: intimate sabotage. It is more efficient than any institution, because it comes wrapped in affection, in genuine concern, in I just do not want you to get hurt. The system you recognize from a distance, it has a name, a building, a badge. Intimate sabotage has none of those signs, and that is why it passes your defenses effortlessly."
        },
        {
          tipo: "paragrafo",
          texto: "Whoever sabotages another person's dream is rarely a conscious villain. They are a product of the same system, trapped in their own leveled version of life. When someone nearby tries something different and it works, that is not automatic inspiration. For many people it is a direct confrontation with their own choice never to have tried. It is easier to distrust someone else's success than to admit your own settling."
        },
        {
          tipo: "destaque",
          texto: "Someone else's resentment is not a verdict on your worth. It is a portrait of the place where the resentful person is still trapped."
        },
        {
          tipo: "divisor"
        },
        {
          tipo: "paragrafo",
          texto: "The system hates the different and hates the dreamer, not by accident, not as an exaggeration of someone who feels persecuted. It hates them because difference and dream, together, are the most concrete proof that the world could be less scarce, less leveled, less controlled than it is."
        },
        {
          tipo: "paragrafo",
          texto: "Every neutralized dreamer is one more confirmation that the structure still works. Every dreamer who escapes neutralization is a visible crack in that same structure, and a visible crack frightens far more people than loud rebellion ever did."
        },
        {
          tipo: "citacao",
          texto: "You are not treated as a threat despite being good at what you do. You are treated as a threat exactly because of it."
        },
        {
          tipo: "paragrafo",
          texto: "Abundance, talent, difference and dream will not be handed over for free, because whoever administers scarcity knows exactly what they lose the day they stop administering it. That is not a reason to quit, and it is not a reason to expect fair recognition from those who benefit from your neutralization. It is simply the rule of the game, with no softened version. Knowing it in advance does not remove the cost. It only removes the surprise."
        },
        {
          tipo: "paragrafo",
          texto: "Be a Worm."
        }
      ]
    },
    tags: ["talento", "nivelamento", "ressentimento", "liberdade", "cultura"],
    data: "2026-09-10",
    lastmod: "2026-09-10",
    slug: "nao-te-odeiam-por-ser-diferente"
  },
  ...fragmentos007a010
];

// Menções conhecidas de autores/filósofos, usadas para enriquecer o JSON-LD
const KNOWN_MENTIONS = [
  "Michel Foucault", "Giorgio Agamben", "Achille Mbembe",
  "Karl Marx", "Friedrich Nietzsche", "Arthur Schopenhauer",
  "Franz Kafka", "Albert Camus", "Jean-Paul Sartre",
  "Søren Kierkegaard", "Barry Schwartz", "Sheena Iyengar",
  "Erich Fromm", "Guy Debord",
  "Nikola Tesla", "Richard Nixon", "Charles de Gaulle",
  "Paul Volcker", "Harry Dexter White", "John Connally",
  "Georges Pompidou", "Frederico II", "Horace Mann",
  "Albrecht von Roon",
  "Stanley Milgram", "Rollo May", "John Taylor Gatto",
  "Elizabeth den Hartog", "Pieter Bruegel", "Paarthurnax"

];

export const countFragmentoWords = (blocos: FragmentoBloco[]): number =>
  blocos.reduce((acc, bloco) => {
    const textoWords = bloco.texto ? bloco.texto.split(/\s+/).length : 0;
    const itensWords = bloco.itens
      ? bloco.itens.reduce((a, item) => a + item.split(/\s+/).length, 0)
      : 0;
    return acc + textoWords + itensWords;
  }, 0);

export const extractFragmentoMentions = (blocos: FragmentoBloco[]): string[] => {
  const allText = blocos
    .map((b) => [b.texto || "", ...(b.itens || [])].join(" "))
    .join(" ");
  return KNOWN_MENTIONS.filter((name) =>
    allText.includes(name.split(" ").pop() || name)
  );
};
