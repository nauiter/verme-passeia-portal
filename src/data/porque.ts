export type PorqueMetric = {
  value: string;
  label: { pt: string; en: string };
};

export type PorqueBlock = {
  id: string;
  eyebrow: { pt: string; en: string };
  title: { pt: string; en: string };
  thesis: { pt: string; en: string };
  paragraphs: { pt: string[]; en: string[] };
  metrics?: PorqueMetric[];
  note?: { pt: string; en: string };
};

export const porqueMeta = {
  slug: "por-que",
  published: "2026-09-22",
  modified: "2026-09-22",
  readingTime: { pt: "12 min de leitura", en: "12 min read" },
  kicker: { pt: "Dossiê audiovisual", en: "Audiovisual dossier" },
  title: { pt: "Por quê?", en: "Por quê?" },
  seoTitle: {
    pt: "Por quê? Medo manufaturado e falácias lógicas | O Verme Passeia",
    en: "Por quê? Manufactured fear and logical fallacies | The Walking Worm",
  },
  description: {
    pt: "Dossiê audiovisual do Verme sobre medo manufaturado, falácias lógicas e os dados por trás de dinheiro, amor, família, trabalho, natalidade, etarismo e solidão.",
    en: "The Worm's audiovisual dossier on manufactured fear, logical fallacies and the data behind money, love, family, work, birth rates, ageism and loneliness.",
  },
  subtitle: {
    pt: "Você tem medo de perder coisas que nunca foram suas. Dinheiro, amor, família, emprego, estudo, filho, velhice, solidão. O medo parece íntimo, mas quase sempre vem pronto, embalado por alguém que ganha quando você confunde susto com fato.",
    en: "You fear losing things that were never really yours. Money, love, family, work, study, children, old age, loneliness. Fear feels intimate, but it often arrives packaged by someone who profits when you confuse fright with fact.",
  },
};

export const porqueLogic = {
  title: { pt: "Medo não é prova", en: "Fear is not proof" },
  text: {
    pt: "A cabeça cai em três armadilhas simples: usar medo como prova, transformar um caso em regra e confundir coincidência com causa. O resto da página só repete isso com nomes diferentes.",
    en: "The mind falls into three simple traps: using fear as proof, turning one case into a rule and confusing coincidence with cause. The rest of the page repeats this with different names.",
  },
  traps: [
    {
      pt: "Usar medo como prova",
      en: "Using fear as proof",
    },
    {
      pt: "Transformar um caso em regra",
      en: "Turning one case into a rule",
    },
    {
      pt: "Confundir coincidência com causa",
      en: "Confusing coincidence with cause",
    },
  ],
};

export const porqueBlocks: PorqueBlock[] = [
  {
    id: "dinheiro",
    eyebrow: { pt: "Bloco 1", en: "Block 1" },
    title: { pt: "Dinheiro que não existe", en: "Money that does not exist" },
    thesis: {
      pt: "O medo do dinheiro tem matéria. Mas nem todo pânico monetário é diagnóstico.",
      en: "The fear of money has substance. But not every monetary panic is a diagnosis.",
    },
    paragraphs: {
      pt: [
        "Em 15 de agosto de 1971, Nixon fechou a janela do ouro. O dólar deixou de ser trocado por ouro por governos estrangeiros e bancos centrais. Bretton Woods prendia o ouro a 35 dólares a onça. Quando a promessa ficou pesada demais, a promessa acabou.",
        "As reservas americanas tinham caído de quase 20 mil toneladas para pouco mais de 8,5 mil. A inflação estava em 5,84% ao ano, o desemprego em 6,1%. O dinheiro moderno ficou sustentado por produção, imposto futuro e confiança geopolítica. Fé organizada com carimbo oficial.",
        "O Brasil conhece o gosto disso. Em março de 1990, a inflação chegou a 82,39% ao mês. Hoje, 82% das famílias brasileiras declaram algum tipo de dívida. O medo do dinheiro não nasce do nada. Mas também não prova que o mundo acaba amanhã.",
      ],
      en: [
        "On August 15, 1971, Nixon closed the gold window. The dollar stopped being exchanged for gold by foreign governments and central banks. Bretton Woods fixed gold at 35 dollars an ounce. When the promise became too heavy, the promise ended.",
        "American reserves had fallen from almost 20 thousand tons to just over 8.5 thousand. Inflation was at 5.84% a year, unemployment at 6.1%. Modern money became supported by production, future taxes and geopolitical trust. Organized faith with an official stamp.",
        "Brazil knows that taste. In March 1990, inflation reached 82.39% a month. Today, 82% of Brazilian families report some kind of debt. Fear of money does not come from nowhere. But it also does not prove the world ends tomorrow.",
      ],
    },
    metrics: [
      { value: "1971", label: { pt: "fim da conversibilidade do dólar em ouro", en: "end of dollar convertibility into gold" } },
      { value: "82,39%", label: { pt: "inflação mensal no Brasil em março de 1990", en: "monthly inflation in Brazil in March 1990" } },
      { value: "82%", label: { pt: "famílias brasileiras com algum tipo de dívida", en: "Brazilian families with some kind of debt" } },
    ],
  },
  {
    id: "amor",
    eyebrow: { pt: "Bloco 2", en: "Block 2" },
    title: { pt: "Amor e chances reais", en: "Love and real chances" },
    thesis: {
      pt: "A separação existe. A estatística não autoriza transformar toda vida afetiva em sentença.",
      en: "Separation exists. Statistics do not authorize turning every affective life into a sentence.",
    },
    paragraphs: {
      pt: [
        "O Brasil registrou 428.301 divórcios em 2024. O número caiu 2,8% em relação a 2023. A tragédia vendida como regra não aparece inteira no dado.",
        "Metade dos divórcios acontece em menos de dez anos de casamento. Isso mudou o tempo da separação, não prova que amar virou impossibilidade estatística.",
        "O próprio relatório não encontrou dado exato e verificável para probabilidade de novo parceiro por faixa etária no Brasil. Onde não há número, o Verme não inventa consolo.",
      ],
      en: [
        "Brazil recorded 428,301 divorces in 2024. The number fell 2.8% compared with 2023. The tragedy sold as a rule does not fully appear in the data.",
        "Half of divorces happen in less than ten years of marriage. That changed the timing of separation, it does not prove love became a statistical impossibility.",
        "The report itself did not find exact and verifiable data for the chance of a new partner by age group in Brazil. Where there is no number, the Worm does not invent comfort.",
      ],
    },
    metrics: [
      { value: "428.301", label: { pt: "divórcios no Brasil em 2024", en: "divorces in Brazil in 2024" } },
      { value: "2,8%", label: { pt: "queda contra 2023", en: "drop compared with 2023" } },
      { value: "50%", label: { pt: "divórcios em menos de dez anos", en: "divorces in less than ten years" } },
    ],
    note: {
      pt: "O relatório não localizou dado exato sobre probabilidade de novo parceiro por faixa etária no Brasil.",
      en: "The report did not locate exact data on the chance of a new partner by age group in Brazil.",
    },
  },
  {
    id: "familia",
    eyebrow: { pt: "Bloco 3", en: "Block 3" },
    title: { pt: "Família que você acha que existiu sempre", en: "The family you think always existed" },
    thesis: {
      pt: "A família nuclear isolada é recente. O pânico sobre sua ruína costuma esquecer sua origem.",
      en: "The isolated nuclear family is recent. Panic over its ruin often forgets its origin.",
    },
    paragraphs: {
      pt: [
        "A família de pai, mãe e filho isolados numa casa pequena não caiu do céu. Ela se consolidou com a Revolução Industrial, quando o trabalho assalariado separou gente, casa e cuidado.",
        "Antes, várias gerações dividiam teto, comida, criança, perda e rotina. O que chamam de destruição da família muitas vezes é só uma família recente quebrando sob uma economia que ela mesma ajudou a servir.",
        "O relatório não localizou o dado exato e atualizado do número médio de moradores por domicílio. Mas encontrou outra rachadura: 5,7% das pessoas vivem com densidade domiciliar excessiva e 23,5% em moradias inadequadas. O problema não é só afeto. É espaço, renda e pressão.",
      ],
      en: [
        "The family of father, mother and child isolated in a small home did not fall from the sky. It consolidated with the Industrial Revolution, when wage labor separated people, home and care.",
        "Before that, several generations shared roof, food, children, loss and routine. What is called the destruction of the family is often just a recent family breaking under an economy it helped serve.",
        "The report did not locate the exact and updated average number of residents per household. But it found another crack: 5.7% of people live with excessive household density and 23.5% in inadequate housing. The problem is not only affection. It is space, income and pressure.",
      ],
    },
    metrics: [
      { value: "5,7%", label: { pt: "pessoas em densidade domiciliar excessiva", en: "people in excessive household density" } },
      { value: "23,5%", label: { pt: "população em moradias inadequadas", en: "population in inadequate housing" } },
    ],
    note: {
      pt: "O dado exato e atualizado de moradores por domicílio não foi localizado no material analisado.",
      en: "The exact and updated residents per household figure was not located in the analyzed material.",
    },
  },
  {
    id: "maquina",
    eyebrow: { pt: "Bloco 4", en: "Block 4" },
    title: { pt: "A máquina que ia acabar com seu emprego", en: "The machine that would end your job" },
    thesis: {
      pt: "A tecnologia apaga tarefas. Nem sempre apaga ocupações inteiras.",
      en: "Technology erases tasks. It does not always erase whole occupations.",
    },
    paragraphs: {
      pt: [
        "Desde os luditas de 1811, toda máquina nova vem acompanhada do mesmo anúncio: agora acabou para o trabalhador. A história é menos limpa que o pânico.",
        "Caixas eletrônicos assumiram saques e depósitos, mas baratearam agências. Bancos abriram mais filiais e o número de caixas nos Estados Unidos cresceu de cerca de 500 mil para 600 mil até 2010. O trabalho mudou de forma.",
        "Leitores de código de barras reduziram o tempo de checkout em 18% a 19%. O comércio vendeu mais, cortou custo e continuou precisando de gente. A tarefa some. O emprego nem sempre desaparece inteiro.",
      ],
      en: [
        "Since the Luddites of 1811, every new machine arrives with the same announcement: now the worker is finished. History is less clean than panic.",
        "ATMs took over withdrawals and deposits, but made branches cheaper. Banks opened more branches and the number of tellers in the United States rose from about 500 thousand to 600 thousand by 2010. The work changed shape.",
        "Barcode scanners reduced checkout time by 18% to 19%. Retail sold more, cut costs and still needed people. The task disappears. The job does not always vanish whole.",
      ],
    },
    metrics: [
      { value: "1811", label: { pt: "início do movimento ludita", en: "beginning of the Luddite movement" } },
      { value: "600 mil", label: { pt: "caixas bancários nos EUA por volta de 2010", en: "bank tellers in the US around 2010" } },
      { value: "18% a 19%", label: { pt: "redução de tempo no checkout", en: "checkout time reduction" } },
    ],
  },
  {
    id: "analfabetismo",
    eyebrow: { pt: "Bloco 5", en: "Block 5" },
    title: { pt: "Analfabetismo e acesso à informação", en: "Illiteracy and access to information" },
    thesis: {
      pt: "O passado não era mais lúcido. Ele tinha menos gente com acesso à palavra.",
      en: "The past was not more lucid. It had fewer people with access to words.",
    },
    paragraphs: {
      pt: [
        "Existe uma nostalgia falsa por um passado em que todo mundo lia, pensava e sabia. O Brasil de 1920 tinha cerca de 65% de analfabetismo. Em 1950, ainda eram 51%.",
        "Hoje, a taxa caiu para 4,9%, a menor da série, embora 8,4 milhões de pessoas com 15 anos ou mais ainda não saibam ler e escrever. Isso não autoriza triunfalismo. Só impede a mentira de que o passado era mais lúcido.",
        "O relatório não encontrou taxa global exata para 1950 nem dado consolidado recente sobre penetração de internet e smartphones no Brasil. Mesmo assim, a direção histórica é clara: mais gente acessa texto, tela e informação do que antes. O ruído cresceu junto.",
      ],
      en: [
        "There is a false nostalgia for a past in which everyone read, thought and knew. Brazil in 1920 had about 65% illiteracy. In 1950, it was still 51%.",
        "Today, the rate has fallen to 4.9%, the lowest in the series, although 8.4 million people aged 15 or more still cannot read and write. This does not authorize triumphalism. It only blocks the lie that the past was more lucid.",
        "The report did not find an exact global rate for 1950 or recent consolidated data on internet and smartphone penetration in Brazil. Even so, the historical direction is clear: more people access text, screens and information than before. The noise grew with it.",
      ],
    },
    metrics: [
      { value: "65%", label: { pt: "analfabetismo no Brasil em 1920", en: "illiteracy in Brazil in 1920" } },
      { value: "4,9%", label: { pt: "taxa atual na menor série histórica", en: "current rate at the lowest historical series" } },
      { value: "8,4 mi", label: { pt: "pessoas ainda sem ler e escrever", en: "people still unable to read and write" } },
    ],
    note: {
      pt: "O material não localizou taxa global exata de 1950 nem dado consolidado recente sobre smartphones no Brasil.",
      en: "The material did not locate an exact 1950 global rate or recent consolidated smartphone data in Brazil.",
    },
  },
  {
    id: "natalidade",
    eyebrow: { pt: "Bloco 6", en: "Block 6" },
    title: { pt: "Escassez e natalidade", en: "Scarcity and birth rates" },
    thesis: {
      pt: "O medo antigo era gente demais. O medo concreto agora é gente de menos sustentando o peso.",
      en: "The old fear was too many people. The concrete fear now is too few people carrying the weight.",
    },
    paragraphs: {
      pt: [
        "Malthus imaginou que a população cresceria até esmagar a comida. Paul Ehrlich vendeu outra versão do apocalipse em 1968. A fome em massa inevitável não veio como profecia fechada.",
        "Hoje, o medo virou do avesso. Em 2024, o Brasil registrou 2.376.901 nascimentos, queda de 5,8% contra 2023 e sexto recuo seguido na série. A proporção de mães com até 24 anos caiu de 51,7% em 2004 para 34,6% em 2024.",
        "O medo antigo, de gente demais, era exagero. O medo novo, de gente de menos para sustentar uma sociedade envelhecida, já tem chão mais duro.",
      ],
      en: [
        "Malthus imagined population would grow until it crushed food supply. Paul Ehrlich sold another version of the apocalypse in 1968. Inevitable mass famine did not arrive as a closed prophecy.",
        "Today, the fear has turned inside out. In 2024, Brazil recorded 2,376,901 births, down 5.8% from 2023 and the sixth consecutive drop in the series. The proportion of mothers aged 24 or younger fell from 51.7% in 2004 to 34.6% in 2024.",
        "The old fear, too many people, was exaggerated. The new fear, too few people to sustain an aging society, already has harder ground.",
      ],
    },
    metrics: [
      { value: "2.376.901", label: { pt: "nascimentos no Brasil em 2024", en: "births in Brazil in 2024" } },
      { value: "5,8%", label: { pt: "queda contra 2023", en: "drop compared with 2023" } },
      { value: "34,6%", label: { pt: "mães com até 24 anos em 2024", en: "mothers aged 24 or younger in 2024" } },
    ],
  },
  {
    id: "etarismo",
    eyebrow: { pt: "Bloco 7", en: "Block 7" },
    title: { pt: "O caso real: etarismo no trabalho", en: "The real case: ageism at work" },
    thesis: {
      pt: "Aqui o vídeo muda de tom. A idade no trabalho é medo com documento.",
      en: "Here the video changes tone. Age at work is fear with documentation.",
    },
    paragraphs: {
      pt: [
        "Aqui o vídeo muda de tom. O trabalhador velho não é uma hipótese abstrata. É corpo em fila, currículo ignorado e contrato rompido quando a idade vira custo.",
        "Em 2025, 8,7 milhões de brasileiros com 60 anos ou mais estavam ocupados. Em dez anos, o número cresceu 53%. Eles já representam 25% do total de ocupados, mas cerca de 57% estão na informalidade.",
        "Um caso no TRT de Minas Gerais expôs a ferida. Um empregado de 64 anos, com cerca de 29 anos na mesma instituição e a oito meses da aposentadoria, foi demitido sem explicação concreta. A indenização por dano moral subiu de 5 mil para 50 mil reais após reconhecimento de etarismo.",
      ],
      en: [
        "Here the video changes tone. The older worker is not an abstract hypothesis. It is a body in line, a resume ignored and a contract broken when age becomes cost.",
        "In 2025, 8.7 million Brazilians aged 60 or older were employed. In ten years, the number grew 53%. They already represent 25% of all employed people, but about 57% are informal.",
        "A case at the Labor Court of Minas Gerais exposed the wound. A 64 year old employee, with about 29 years at the same institution and eight months from retirement, was dismissed without concrete explanation. Moral damages rose from 5 thousand to 50 thousand reais after ageism was recognized.",
      ],
    },
    metrics: [
      { value: "8,7 mi", label: { pt: "brasileiros 60 mais ocupados", en: "employed Brazilians aged 60 plus" } },
      { value: "57%", label: { pt: "trabalhadores mais velhos na informalidade", en: "older workers in informality" } },
      { value: "R$ 50 mil", label: { pt: "indenização após reconhecimento de etarismo", en: "damages after ageism was recognized" } },
    ],
  },
  {
    id: "solidao",
    eyebrow: { pt: "Bloco 8", en: "Block 8" },
    title: { pt: "Quem lucra com sua solidão", en: "Who profits from your loneliness" },
    thesis: {
      pt: "O vazio não ficou vazio. Virou assinatura, entrega, interface e recorrência.",
      en: "The void did not stay empty. It became subscription, delivery, interface and recurrence.",
    },
    paragraphs: {
      pt: [
        "Enquanto família, amor e trabalho ficam frágeis, alguém ocupa o vazio. O mercado global de aplicativos de namoro foi avaliado em 12,1 bilhões de dólares em 2025, com projeção de 21,4 bilhões até 2033. Assinaturas sustentam 63% da receita.",
        "No Brasil, o iFood movimentou 167 bilhões de reais na economia em 2025, crescimento de 175% desde 2020. A conveniência vira infraestrutura da vida sozinha. A entrega chega mais rápido que a visita.",
        "O relatório não encontrou dado exato sobre gasto médio de pessoas sozinhas com conveniência. Encontrou a pressão básica: famílias de até dois salários gastam 61% do orçamento com alimentação e habitação. A solidão custa caro mesmo quando ninguém chama de produto.",
      ],
      en: [
        "As family, love and work become fragile, someone occupies the void. The global dating app market was valued at 12.1 billion dollars in 2025, with a projection of 21.4 billion by 2033. Subscriptions sustain 63% of revenue.",
        "In Brazil, iFood moved 167 billion reais through the economy in 2025, a 175% growth since 2020. Convenience becomes infrastructure for solitary life. Delivery arrives faster than a visit.",
        "The report did not find exact data on the average convenience spending of people living alone. It found the basic pressure: families earning up to two minimum wages spend 61% of their budget on food and housing. Loneliness is expensive even when nobody calls it a product.",
      ],
    },
    metrics: [
      { value: "US$ 12,1 bi", label: { pt: "mercado global de apps de namoro em 2025", en: "global dating app market in 2025" } },
      { value: "R$ 167 bi", label: { pt: "iFood na economia brasileira em 2025", en: "iFood in the Brazilian economy in 2025" } },
      { value: "61%", label: { pt: "orçamento com alimentação e habitação", en: "budget spent on food and housing" } },
    ],
    note: {
      pt: "O material não localizou comparação exata de gastos de conveniência entre pessoas sozinhas e acompanhadas.",
      en: "The material did not locate an exact comparison of convenience spending between people living alone and accompanied people.",
    },
  },
  {
    id: "veredito",
    eyebrow: { pt: "Fechamento", en: "Closing" },
    title: { pt: "Veredito do Verme", en: "The Worm's verdict" },
    thesis: {
      pt: "O problema não é sentir medo. O problema é olhar para o medo errado.",
      en: "The problem is not feeling fear. The problem is staring at the wrong fear.",
    },
    paragraphs: {
      pt: [
        "Não é o fim do mundo que te vendem todo dia. É medo embalado para você continuar comprando produto, resposta pronta, guerra cultural, curso, aplicativo, entrega, explicação fácil.",
        "A Teoria da Gestão do Terror ajuda a entender o vício. Desde 1986, Greenberg, Pyszczynski e Solomon mostram como a consciência da morte faz gente se agarrar com mais força a visões de mundo. Mais de 1.500 estudos testaram essa ideia.",
        "Pode ser religião, política, colapso econômico, família ideal, nostalgia ou futuro tecnológico. O medo vira abrigo porque dá forma ao vazio. O Verme não está aqui para te consolar. Só trouxe o que os números deixam no concreto.",
      ],
      en: [
        "It is not the end of the world they sell you every day. It is fear packaged so you keep buying products, ready answers, culture wars, courses, apps, deliveries, easy explanations.",
        "Terror Management Theory helps explain the addiction. Since 1986, Greenberg, Pyszczynski and Solomon have shown how awareness of death makes people cling more strongly to worldviews. More than 1,500 studies have tested this idea.",
        "It can be religion, politics, economic collapse, the ideal family, nostalgia or the technological future. Fear becomes shelter because it gives shape to the void. The Worm is not here to console you. It only brought what the numbers leave on the concrete.",
      ],
    },
    metrics: [
      { value: "1986", label: { pt: "formulação da Teoria da Gestão do Terror", en: "formulation of Terror Management Theory" } },
      { value: "1.500+", label: { pt: "estudos sobre saliência da mortalidade", en: "studies on mortality salience" } },
      { value: "32º", label: { pt: "posição do Brasil no relatório de felicidade citado", en: "Brazil's position in the cited happiness report" } },
    ],
  },
];

export const porqueSources = [
  "IBGE",
  "TRT MG",
  "Banco Central",
  "UNESCO",
  "World Happiness Report",
  "Terror Management Theory",
  "James Bessen",
  "iFood",
];
