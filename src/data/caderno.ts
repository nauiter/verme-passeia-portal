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
        }
      ]
    },
    tags: ["biopolitica", "trabalho", "capitalismo", "foucault", "alienacao"],
    data: "2026-03-04",
    slug: "matematica-do-descarte-humano"
  }
];
