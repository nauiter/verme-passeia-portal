export type VideoCategory = "sociedade" | "dossie" | "ensaio" | "caderno";

export interface VideoRegistro {
  youtubeId: string;
  title: string;
  duration: string; // mm:ss
  category: VideoCategory;
  hook: { pt: string; en: string };
  featured?: boolean;
}

export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@overmepasseia";

export const videoCategories: Record<VideoCategory, { pt: string; en: string }> = {
  sociedade: { pt: "Sociedade", en: "Society" },
  dossie: { pt: "Dossiê", en: "Dossier" },
  ensaio: { pt: "Ensaio", en: "Essay" },
  caderno: { pt: "Caderno", en: "Notebook" },
};

export const videos: VideoRegistro[] = [
  {
    youtubeId: "tq0nZa1T4nI",
    title: "KAKISTOCRACIA: o governo dos piores",
    duration: "16:04",
    category: "sociedade",
    featured: true,
    hook: {
      pt: "Existe uma palavra para o governo dos piores. Quase ninguém no Brasil conhece. Mas o sistema que ela descreve, todo mundo paga.",
      en: "There is a word for the rule of the worst. Almost no one in Brazil knows it. But everyone pays for the system it describes.",
    },
  },
  {
    youtubeId: "JlS0bAOHfzA",
    title: "A Desigualdade Social no Brasil: Um Trabalhador Fala sobre a Realidade",
    duration: "12:15",
    category: "sociedade",
    featured: true,
    hook: {
      pt: "Quem carrega o país nas costas é quem menos fica com o que ele produz. Um trabalhador faz a conta que ninguém em Brasília quer fazer.",
      en: "Those who carry the country get the least of what it produces. A worker does the math nobody in Brasília wants to do.",
    },
  },
  {
    youtubeId: "GZnuRoaGe5U",
    title: "Como os EUA escravizaram o mundo com uma única decisão",
    duration: "13:06",
    category: "dossie",
    featured: true,
    hook: {
      pt: "Um único país decidiu o valor do dinheiro de todos os outros. Você paga essa decisão no mercado, toda semana.",
      en: "One country decided the value of everyone else's money. You pay for that decision at the market, every week.",
    },
  },
  {
    youtubeId: "rTlcxOHwkWw",
    title: "NPCs da vida real: por que ninguém mais pensa?",
    duration: "11:35",
    category: "ensaio",
    featured: true,
    hook: {
      pt: "O sistema não precisa proibir ninguém de pensar. Basta deixar todo mundo ocupado demais pra tentar.",
      en: "The system does not need to forbid thinking. It just keeps everyone too busy to try.",
    },
  },
  {
    youtubeId: "oLfBr5jQ2Yc",
    title: "Isso Não É Personagem, É o Que Sobrou de Mim",
    duration: "19:27",
    category: "caderno",
    featured: true,
    hook: {
      pt: "O Verme não é fantasia. É o que restou de um homem depois que o sistema terminou de usar ele.",
      en: "The Worm is not fiction. It is what remained of a man after the system was done using him.",
    },
  },
  {
    youtubeId: "eBByq560GnM",
    title: "Kafka e o horror da rotina: você é um Verme?",
    duration: "14:01",
    category: "ensaio",
    hook: {
      pt: "Gregor Samsa acordou inseto e a primeira preocupação dele foi chegar atrasado no trabalho. Mais de cem anos depois, a preocupação é a mesma.",
      en: "Gregor Samsa woke up an insect and his first worry was being late for work. Over a hundred years later, the worry is the same.",
    },
  },
  {
    youtubeId: "QXjjNIEl_po",
    title: "Por que o mundo odeia o seu sucesso?",
    duration: "18:29",
    category: "ensaio",
    hook: {
      pt: "Quando você cresce, quem estava do seu lado começa a contar as suas perdas. O sistema treinou todo mundo a ver o vizinho como concorrente.",
      en: "When you grow, those beside you start counting your losses. The system trained everyone to see the neighbor as a competitor.",
    },
  },
  {
    youtubeId: "l5138Vbh1vc",
    title: "O Preço da Dívida: R$272.701,09 e a Busca Pela Liberdade Real",
    duration: "8:29",
    category: "caderno",
    hook: {
      pt: "R$ 272.701,09. É isso que custa a liberdade que o banco diz que te vendeu.",
      en: "R$ 272,701.09. That is the price of the freedom the bank says it sold you.",
    },
  },
  {
    youtubeId: "WeczwJh73x8",
    title: "O Que Se Esconde Por Trás do Comportamento Tóxico no Trabalho?",
    duration: "6:35",
    category: "sociedade",
    hook: {
      pt: "O chefe que humilha não nasceu assim. Ele só repete o que a empresa premia.",
      en: "The boss who humiliates was not born that way. He repeats what the company rewards.",
    },
  },
];

export const toIsoDuration = (d: string) => {
  const [m, s] = d.split(":").map(Number);
  return `PT${m}M${s}S`;
};

export const thumbUrl = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
