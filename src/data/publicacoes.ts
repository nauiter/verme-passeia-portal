export type ArtigoBloco =
  | { tipo: "p"; texto: string }
  | { tipo: "h2"; texto: string }
  | { tipo: "h3"; texto: string }
  | { tipo: "lista"; itens: string[] }
  | { tipo: "meta"; texto: string };

export interface Artigo {
  slug: string;
  kicker: { pt: string; en: string };
  titulo: { pt: string; en: string };
  subtitulo: { pt: string; en: string };
  data: string;
  tempoLeitura: { pt: string; en: string };
  capaAlt: { pt: string; en: string };
  conteudo: { pt: ArtigoBloco[]; en: ArtigoBloco[] };
}

export const artigos: Artigo[] = [
  {
    slug: "exercito-inpi",
    kicker: { pt: "Artigo • Nauiter Master", en: "Article • Nauiter Master" },
    titulo: {
      pt: "Do Exército ao INPI: como construí 6 plataformas de IA enquanto servia ao Brasil",
      en: "From the Army to INPI: how I built 6 AI platforms while serving Brazil",
    },
    subtitulo: {
      pt: "Mais de 14 anos entre telecomunicações militares, IA e estratégia digital culminam no registro do Avalia Cidade no INPI (BR 51 2025 006241-9).",
      en: "Over 14 years between military telecommunications, AI and digital strategy converge in the INPI registration of Avalia Cidade (BR 51 2025 006241-9).",
    },
    data: "2025-12-09",
    tempoLeitura: { pt: "6 min de leitura", en: "6 min read" },
    capaAlt: {
      pt: "Nauiter Master discursando ao microfone em palco de evento de tecnologia",
      en: "Nauiter Master speaking on a tech event stage with a microphone",
    },
    conteudo: {
      pt: [
        { tipo: "p", texto: "Não é todo dia que um Sargento de Telecomunicações do Exército Brasileiro registra um software no INPI." },
        { tipo: "p", texto: "Mas foi exatamente isso que aconteceu em novembro de 2025, quando o Avalia Cidade, plataforma de avaliação urbana que desenvolvi para Macapá, recebeu o certificado de registro BR 51 2025 006241-9, publicado na Revista da Propriedade Industrial Nº 2866." },
        { tipo: "p", texto: "Esse registro não foi um acidente. Foi o resultado de mais de 14 anos de trabalho na interseção entre tecnologia militar, estratégia digital e inteligência artificial. E quero compartilhar como cheguei aqui." },
        { tipo: "h2", texto: "O começo: telecomunicações militares como escola de sistemas críticos" },
        { tipo: "p", texto: "Em 2014, iniciei minha carreira no Exército Brasileiro como Soldado de Infantaria. Em 2017, após formação técnica na Escola de Sargentos das Armas (ESA), assumi funções de Sargento de Telecomunicações." },
        { tipo: "p", texto: "Trabalhar com sistemas de comunicação militares é uma escola brutal de pensamento sistêmico. Falha não é opção. Redundância é obrigação. Documentação é lei." },
        { tipo: "p", texto: "Essa mentalidade moldou a forma como construo software até hoje." },
        { tipo: "h2", texto: "A virada: quando percebi que IA era o próximo nível" },
        { tipo: "p", texto: "Entre 2020 e 2023, atuei como Gestor de TI no 23° Batalhão de Infantaria em Blumenau, SC. Foi nesse período que comecei a estudar inteligência artificial com profundidade, não como curiosidade acadêmica, mas como ferramenta operacional." },
        { tipo: "p", texto: "Paralelamente, iniciei minha graduação em Análise e Desenvolvimento de Sistemas na Estácio, seguida de pós-graduação em Marketing Digital e, mais recentemente, em Direito Digital. Três frentes que hoje convergem em tudo que construo." },
        { tipo: "h2", texto: "Os projetos: 6 plataformas ativas construídas com React, TypeScript e Supabase" },
        { tipo: "h3", texto: "Avalia Macapá" },
        { tipo: "p", texto: "Plataforma web de avaliação urbana para mapear e avaliar serviços em Macapá. O software base, Avalia Cidade v1.0.0, foi registrado no INPI em dezembro de 2025. Desenvolvido com PL/SQL, JavaScript, SQL e CSS." },
        { tipo: "meta", texto: "URL: avaliamacapa.com.br" },
        { tipo: "h3", texto: "Sweet Life Animes" },
        { tipo: "p", texto: "Marca criativa voltada ao empoderamento de artistas digitais por meio de IA. Comunidade ativa de criadores explorando arte digital e narrativas geradas com inteligência artificial." },
        { tipo: "h3", texto: "Sweet Life Academy" },
        { tipo: "p", texto: "Plataforma de educação em IA e automação criativa. Cursos e mentorias em prompt engineering e workflows para criadores de conteúdo." },
        { tipo: "h3", texto: "O Verme Passeia" },
        { tipo: "p", texto: "Projeto autoral existencial e estético. Fusão de filosofia, design e estética pós-punk. Uma experiência de identidade digital que recusa o raso." },
        { tipo: "h3", texto: "Chaos Oracle" },
        { tipo: "p", texto: "Ferramenta de tomada de decisão baseada em teoria do caos. Um oráculo moderno que transforma o acaso em método simbólico." },
        { tipo: "h2", texto: "O que aprendi construindo enquanto servia" },
        {
          tipo: "lista",
          itens: [
            "Sistemas militares ensinam resiliência de arquitetura. Aplico isso em todo projeto de software.",
            "IA não substitui pensamento estratégico. Ela amplifica quem já pensa bem.",
            "Registrar propriedade intelectual é o passo que separa criador de empreendedor.",
            "A intersecção entre arte e tecnologia é onde as soluções mais interessantes nascem.",
          ],
        },
        { tipo: "h2", texto: "Onde estou agora" },
        { tipo: "p", texto: "Sigo servindo no Exército Brasileiro, agora no Setor de Fiscalização do 34° BIS em Macapá. E sigo construindo: novas features no Avalia Macapá, novos cursos na Sweet Life Academy, novos fragmentos no O Verme Passeia." },
        { tipo: "p", texto: "Se você trabalha com IA, automação ou estratégia digital e quer trocar ideias, minha DM está aberta." },
      ],
      en: [
        { tipo: "p", texto: "It is not every day that a Telecommunications Sergeant of the Brazilian Army registers software at INPI." },
        { tipo: "p", texto: "But that is exactly what happened in November 2025, when Avalia Cidade, the urban evaluation platform I developed for Macapá, received certificate BR 51 2025 006241-9, published in the Industrial Property Gazette No. 2866." },
        { tipo: "p", texto: "This registration was no accident. It was the result of over 14 years working at the intersection of military technology, digital strategy and artificial intelligence. I want to share how I got here." },
        { tipo: "h2", texto: "The beginning: military telecommunications as a school for critical systems" },
        { tipo: "p", texto: "In 2014, I began my career in the Brazilian Army as an Infantry Soldier. In 2017, after technical training at the Sergeants School (ESA), I took on duties as a Telecommunications Sergeant." },
        { tipo: "p", texto: "Working with military communication systems is a brutal school of systemic thinking. Failure is not an option. Redundancy is a requirement. Documentation is law." },
        { tipo: "p", texto: "That mindset still shapes the way I build software today." },
        { tipo: "h2", texto: "The turn: when I realized AI was the next level" },
        { tipo: "p", texto: "Between 2020 and 2023, I served as IT Manager at the 23rd Infantry Battalion in Blumenau, SC. That was when I began studying artificial intelligence in depth, not as academic curiosity, but as an operational tool." },
        { tipo: "p", texto: "In parallel, I started my degree in Systems Analysis and Development at Estácio, followed by graduate studies in Digital Marketing and, more recently, in Digital Law. Three fronts that now converge in everything I build." },
        { tipo: "h2", texto: "The projects: 6 active platforms built with React, TypeScript and Supabase" },
        { tipo: "h3", texto: "Avalia Macapá" },
        { tipo: "p", texto: "Web platform for urban evaluation to map and rate services in Macapá. The base software, Avalia Cidade v1.0.0, was registered at INPI in December 2025. Built with PL/SQL, JavaScript, SQL and CSS." },
        { tipo: "meta", texto: "URL: avaliamacapa.com.br" },
        { tipo: "h3", texto: "Sweet Life Animes" },
        { tipo: "p", texto: "Creative brand focused on empowering digital artists through AI. An active community of creators exploring digital art and AI generated narratives." },
        { tipo: "h3", texto: "Sweet Life Academy" },
        { tipo: "p", texto: "Education platform for AI and creative automation. Courses and mentorships in prompt engineering and workflows for content creators." },
        { tipo: "h3", texto: "O Verme Passeia" },
        { tipo: "p", texto: "An authorial existential and aesthetic project. A fusion of philosophy, design and post punk aesthetics. A digital identity experience that refuses the shallow." },
        { tipo: "h3", texto: "Chaos Oracle" },
        { tipo: "p", texto: "Decision making tool based on chaos theory. A modern oracle that turns randomness into symbolic method." },
        { tipo: "h2", texto: "What I learned building while serving" },
        {
          tipo: "lista",
          itens: [
            "Military systems teach architectural resilience. I apply that in every software project.",
            "AI does not replace strategic thinking. It amplifies those who already think well.",
            "Registering intellectual property is the step that separates a creator from an entrepreneur.",
            "The intersection between art and technology is where the most interesting solutions are born.",
          ],
        },
        { tipo: "h2", texto: "Where I am now" },
        { tipo: "p", texto: "I continue serving in the Brazilian Army, now in the Inspection Sector of the 34th BIS in Macapá. And I keep building: new features on Avalia Macapá, new courses on Sweet Life Academy, new fragments on O Verme Passeia." },
        { tipo: "p", texto: "If you work with AI, automation or digital strategy and want to exchange ideas, my DM is open." },
      ],
    },
  },
];
