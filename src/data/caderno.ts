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
  }
];

// Menções conhecidas de autores/filósofos, usadas para enriquecer o JSON-LD
const KNOWN_MENTIONS = [
  "Michel Foucault", "Giorgio Agamben", "Achille Mbembe",
  "Karl Marx", "Friedrich Nietzsche", "Arthur Schopenhauer",
  "Franz Kafka", "Albert Camus", "Jean-Paul Sartre",
  "Søren Kierkegaard", "Barry Schwartz", "Sheena Iyengar",
  "Erich Fromm", "Guy Debord"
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
