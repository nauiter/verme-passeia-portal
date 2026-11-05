import type { Language } from "@/contexts/LanguageContext";
import { SISTEMA_VERME_CHECKOUT_URL } from "@/data/sistemaVerme";
import {
  AUTHOR_NAME,
  AUTHOR_PROFILES,
  AUTHOR_URL,
  OG_IMAGE_URL,
  SITE_BASE_URL,
  SOCIAL_PROFILES,
  getFullUrl,
  getSiteName,
} from "./constants";

export interface SchemaContext {
  language: Language;
  path: string;
  title: string;
  description: string;
  publishedTime?: string;
  modifiedTime?: string;
  tags: string[];
  wordCount?: number;
  mentions: string[];
  image?: string;
}

type Schema = Record<string, unknown>;

const authorRef = { "@type": "Person", "name": AUTHOR_NAME };
const authorRefWithUrl = { "@type": "Person", "name": AUTHOR_NAME, "url": AUTHOR_URL, "sameAs": AUTHOR_PROFILES };

const getInLanguage = (language: Language) => (language === "en" ? "en" : "pt-BR");

const buildWebsiteSchema = ({ language, description }: SchemaContext): Schema => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": getSiteName(language),
  "url": SITE_BASE_URL,
  "description": description,
  "inLanguage": getInLanguage(language),
  "author": authorRef,
});

const buildBookSchema = ({ language, path }: SchemaContext): Schema | null => {
  if (path !== "/") return null;
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    "name": getSiteName(language),
    "url": SITE_BASE_URL,
    "author": authorRefWithUrl,
    "publisher": authorRef,
    "genre": language === "en" ? "Philosophy / Existentialism" : "Filosofia / Existencialismo",
    "inLanguage": getInLanguage(language),
    "description": language === "en"
      ? "A work born from the weight of existing without explanation. The Walking Worm doesn't offer answers, it offers company in the dark."
      : "Nascido do peso de existir sem explicação. O Verme Passeia não oferece respostas, oferece companhia na escuridão.",
    "sameAs": SOCIAL_PROFILES,
  };
};

const buildPersonSchema = ({ language }: SchemaContext): Schema => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "name": AUTHOR_NAME,
  "url": AUTHOR_URL,
  "jobTitle": language === "en" ? "Writer & Creator" : "Escritor & Criador",
  "description": language === "en"
    ? "Author of The Walking Worm, focused on experimental literature, existential poetry, and conceptual art with brutalist aesthetics."
    : "Autor de O Verme Passeia, focado em literatura experimental, poesia existencial e arte conceitual com estética brutalista.",
  "sameAs": AUTHOR_PROFILES,
});

const buildBreadcrumbSchema = ({ language, path, title }: SchemaContext): Schema | null => {
  if (path === "/") return null;
  const isFragment = path.startsWith("/caderno/") && path !== "/caderno";
  const home = {
    "@type": "ListItem",
    "position": 1,
    "name": language === "en" ? "Home" : "Início",
    "item": SITE_BASE_URL,
  };
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": isFragment
      ? [
          home,
          {
            "@type": "ListItem",
            "position": 2,
            "name": language === "en" ? "Worm Notebook" : "Caderno do Verme",
            "item": `${SITE_BASE_URL}/caderno`,
          },
          { "@type": "ListItem", "position": 3, "name": title, "item": getFullUrl(path) },
        ]
      : [
          home,
          { "@type": "ListItem", "position": 2, "name": title, "item": getFullUrl(path) },
        ],
  };
};

const buildCreativeWorkSchema = ({ language, path, description }: SchemaContext): Schema | null => {
  if (path !== "/") return null;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": getSiteName(language),
    "author": authorRef,
    "genre": ["Poetry", "Existentialism", "Philosophy", "Experimental Literature"],
    "inLanguage": getInLanguage(language),
    "url": SITE_BASE_URL,
    "description": description,
    "about": language === "en"
      ? ["Poetic-existential manifesto", "Isolation and survival", "Contemporary existential philosophy"]
      : ["Manifesto poético-existencial", "Isolamento e sobrevivência", "Filosofia existencial contemporânea"],
    "keywords": language === "en"
      ? "existential poetry, nihilism, literary brutalism, poetic manifesto"
      : "poesia existencial, nihilismo, brutalismo literário, manifesto poético",
  };
};

const HOME_FAQ: Record<Language, { question: string; answer: string }[]> = {
  en: [
    {
      question: "What is The Walking Worm?",
      answer: "The Walking Worm is a work created by Nauiter Master for those who have felt the weight of existing without being able to name it. It does not explain. It accompanies.",
    },
    {
      question: "Who is Nauiter Master?",
      answer: "Nauiter Master is the author behind The Walking Worm, a creator focused on experimental literature, existential poetry, and conceptual art with brutalist aesthetics.",
    },
    {
      question: "Where can I follow The Walking Worm?",
      answer: "You can follow The Walking Worm on social media: YouTube, Instagram, Twitter/X, Facebook, LinkedIn Newsletter, and Reddit.",
    },
    {
      question: "What are the Commandments of the Worm?",
      answer: "The Commandments of the Worm are poetic-philosophical principles that guide the existential posture of those who crawl. They are not rules, they are recognitions.",
    },
    {
      question: "What does it mean to be a Worm?",
      answer: "To be a Worm is to accept the weight of existing without pretending it is light. It is not weakness, it is honesty in a world that demands performance.",
    },
    {
      question: "Is The Walking Worm free?",
      answer: "Yes. The Walking Worm is entirely free to read and experience. Donations are welcome but never required.",
    },
  ],
  pt: [
    {
      question: "O que é O Verme Passeia?",
      answer: "O Verme Passeia é uma obra de Nauiter Master para quem já sentiu o peso de existir sem conseguir nomear. Ele não explica. Ele acompanha.",
    },
    {
      question: "Quem é Nauiter Master?",
      answer: "Nauiter Master é o autor por trás de O Verme Passeia, um criador focado em literatura experimental, poesia existencial e arte conceitual com estética brutalista.",
    },
    {
      question: "Onde posso acompanhar O Verme Passeia?",
      answer: "Você pode acompanhar O Verme Passeia nas redes sociais: YouTube, Instagram, Twitter/X, Facebook, LinkedIn Newsletter e Reddit.",
    },
    {
      question: "O que são os Mandamentos do Verme?",
      answer: "Os Mandamentos do Verme são princípios poético-filosóficos que orientam a postura existencial de quem rasteja. Não são regras, são reconhecimentos.",
    },
    {
      question: "O que significa ser Verme?",
      answer: "Ser Verme é aceitar o peso de existir sem fingir que é leve. Não é fraqueza, é honestidade num mundo que exige performance.",
    },
    {
      question: "O Verme Passeia é gratuito?",
      answer: "Sim. O Verme Passeia é inteiramente gratuito para ler e experimentar. Doações são bem-vindas, mas nunca obrigatórias.",
    },
  ],
};

const SISTEMA_VERME_FAQ = [
  {
    question: "O que é o Sistema Verme?",
    answer: "É um framework de produção de conteúdo para criadores solo de YouTube: thumbnail orientado a dado, roteiro em 3 atos, metadados e pipeline de produção, testado em canal real sem equipe.",
  },
  {
    question: "Preciso de equipe ou editor para aplicar o Sistema Verme?",
    answer: "Não. O sistema foi construído para ser aplicado por um criador sozinho, sem editor, redator ou agência contratados.",
  },
  {
    question: "Qual o preço do Sistema Verme e como funciona a garantia?",
    answer: "R$ 97,90 à vista ou em até 3x, com garantia incondicional de 7 dias e reembolso total.",
  },
  {
    question: "Por quanto tempo tenho acesso ao Sistema Verme?",
    answer: "Acesso sem prazo: o conteúdo e suas atualizações ficam liberados permanentemente após a compra.",
  },
];

const toFaqSchema = (faq: { question: string; answer: string }[]): Schema => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faq.map(({ question, answer }) => ({
    "@type": "Question",
    "name": question,
    "acceptedAnswer": { "@type": "Answer", "text": answer },
  })),
});

const buildHomeFaqSchema = ({ language, path }: SchemaContext): Schema | null =>
  path === "/" ? toFaqSchema(HOME_FAQ[language]) : null;

const buildSpeakableSchema = ({ path }: SchemaContext): Schema | null => {
  if (path !== "/") return null;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": [".hero-title", ".quote-text", ".mandamento-text", ".reflections-text", ".entrada-text", ".hidra-text"],
    },
    "url": getFullUrl(path),
  };
};

const buildProductSchema = ({ path, description }: SchemaContext): Schema | null => {
  if (path !== "/sistema-verme") return null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Sistema Verme",
    "description": description,
    "brand": { "@type": "Brand", "name": AUTHOR_NAME },
    "url": getFullUrl(path),
    "image": OG_IMAGE_URL,
    "offers": {
      "@type": "Offer",
      "url": SISTEMA_VERME_CHECKOUT_URL,
      "priceCurrency": "BRL",
      "price": "97.90",
      "availability": "https://schema.org/InStock",
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 7,
        "applicableCountry": "BR",
      },
    },
  };
};

const buildSistemaVermeFaqSchema = ({ path }: SchemaContext): Schema | null =>
  path === "/sistema-verme" ? toFaqSchema(SISTEMA_VERME_FAQ) : null;

const buildHomeArticleSchema = ({ language, path, description }: SchemaContext): Schema | null => {
  if (path !== "/") return null;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": language === "en"
      ? "The Walking Worm - Poetic-Existential Manifesto"
      : "O Verme Passeia - Manifesto Poético-Existencial",
    "description": description,
    "author": authorRefWithUrl,
    "publisher": {
      "@type": "Organization",
      "name": getSiteName(language),
      "logo": { "@type": "ImageObject", "url": OG_IMAGE_URL },
    },
    "datePublished": "2024-12-01",
    "dateModified": "2026-03-04",
    "mainEntityOfPage": getFullUrl(path),
    "keywords": language === "en"
      ? "existential poetry, poetic manifesto, nihilism, literary brutalism, contemporary philosophy, experimental Brazilian literature"
      : "poesia existencial, manifesto poético, nihilismo, brutalismo literário, filosofia contemporânea, literatura experimental brasileira",
    "articleSection": language === "en" ? "Commandments" : "Mandamentos",
    "inLanguage": getInLanguage(language),
    "contentRating": "general",
  };
};

const buildFragmentArticleSchema = (ctx: SchemaContext): Schema | null => {
  const { language, path, title, description, publishedTime, modifiedTime, tags, wordCount, mentions } = ctx;
  const isFragment = path.startsWith("/caderno/") && path !== "/caderno";
  if (!isFragment || !publishedTime) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": title,
    "description": description,
    "author": authorRefWithUrl,
    "publisher": {
      "@type": "Organization",
      "name": getSiteName(language),
      "logo": { "@type": "ImageObject", "url": OG_IMAGE_URL },
    },
    "datePublished": publishedTime,
    "dateModified": modifiedTime || publishedTime,
    "mainEntityOfPage": getFullUrl(path),
    "inLanguage": getInLanguage(language),
    "image": OG_IMAGE_URL,
    "url": getFullUrl(path),
    ...(wordCount ? { "wordCount": wordCount } : {}),
    ...(wordCount ? { "timeRequired": `PT${Math.ceil(wordCount / 200)}M` } : {}),
    ...(tags.length > 0 ? { "keywords": tags.join(", ") } : {}),
    "isPartOf": {
      "@type": "Blog",
      "name": language === "en" ? "Worm Notebook" : "Caderno do Verme",
      "url": `${SITE_BASE_URL}/caderno`,
      "description": language === "en"
        ? "Philosophical records, research and fragments from The Walking Worm archive."
        : "Registros filosóficos, pesquisas e fragmentos do arquivo de O Verme Passeia.",
    },
    "about": tags.map((tag) => ({ "@type": "Thing", "name": tag })),
    ...(mentions.length > 0
      ? { "mentions": mentions.map((m) => ({ "@type": "Person", "name": m })) }
      : {}),
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "blockquote", ".destaque-text", "article p:first-of-type"],
    },
  };
};

const buildPublicacaoArticleSchema = (ctx: SchemaContext): Schema | null => {
  const { language, path, title, description, publishedTime, modifiedTime } = ctx;
  if (!path.startsWith("/publicacoes/") || !publishedTime) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "author": authorRefWithUrl,
    "publisher": {
      "@type": "Organization",
      "name": getSiteName(language),
      "logo": { "@type": "ImageObject", "url": OG_IMAGE_URL },
    },
    "datePublished": publishedTime,
    "dateModified": modifiedTime || publishedTime,
    "mainEntityOfPage": getFullUrl(path),
    "inLanguage": getInLanguage(language),
    "image": OG_IMAGE_URL,
    "url": getFullUrl(path),
  };
};

const buildPorqueArticleSchema = (ctx: SchemaContext): Schema | null => {
  const { language, path, title, description, publishedTime, modifiedTime, tags, wordCount, mentions } = ctx;
  if (path !== "/por-que" && path !== "/o-nome") return null;
  const isNome = path === "/o-nome";
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "author": authorRefWithUrl,
    "publisher": {
      "@type": "Organization",
      "name": getSiteName(language),
      "logo": { "@type": "ImageObject", "url": OG_IMAGE_URL },
    },
    "datePublished": publishedTime || "2026-09-22T00:00:00+00:00",
    "dateModified": modifiedTime || publishedTime || "2026-09-22T00:00:00+00:00",
    "mainEntityOfPage": getFullUrl(path),
    "inLanguage": getInLanguage(language),
    "image": OG_IMAGE_URL,
    "url": getFullUrl(path),
    "articleSection": isNome ? (language === "en" ? "Origin" : "Origem") : (language === "en" ? "Audiovisual dossier" : "Dossiê audiovisual"),
    ...(wordCount ? { "wordCount": wordCount } : {}),
    ...(wordCount ? { "timeRequired": `PT${Math.ceil(wordCount / 200)}M` } : {}),
    ...(tags.length > 0 ? { "keywords": tags.join(", ") } : {}),
    "about": [
      ...(tags.length > 0 ? tags.map((tag) => ({ "@type": "Thing", "name": tag })) : []),
      ...(isNome
        ? [{
            "@type": "MusicComposition",
            "name": "Flores Astrais",
            "composer": [{ "@type": "Person", "name": "João Ricardo" }, { "@type": "Person", "name": "João Apolinário" }],
            "recordedAs": { "@type": "MusicRecording", "inAlbum": { "@type": "MusicAlbum", "name": "Secos & Molhados II", "byArtist": { "@type": "MusicGroup", "name": "Secos & Molhados" } } },
          }]
        : [
            { "@type": "Thing", "name": language === "en" ? "Manufactured fear" : "Medo manufaturado" },
            { "@type": "Thing", "name": language === "en" ? "Logical fallacies" : "Falácias lógicas" },
          ]),
    ],
    ...(mentions.length > 0
      ? { "mentions": mentions.map((m) => ({ "@type": "Person", "name": m })) }
      : {}),
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "article h2", "article p:first-of-type"],
    },
  };
};

/**
 * Monta todos os schemas JSON-LD da página, na ordem em que devem ser
 * injetados no <head>. Builders que não se aplicam à rota retornam null
 * e são filtrados.
 */
const buildAutorProfileSchema = ({ language, path, title, description }: SchemaContext): Schema | null => {
  if (path !== "/autor") return null;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "url": getFullUrl(path),
    "name": title,
    "description": description,
    "inLanguage": getInLanguage(language),
    "mainEntity": { ...authorRefWithUrl, "worksFor": { "@type": "Organization", "name": getSiteName(language), "url": SITE_BASE_URL } },
  };
};

const buildComunidadeSchema = ({ language, path, title, description }: SchemaContext): Schema | null => {
  if (path !== "/comunidade") return null;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "url": getFullUrl(path),
    "name": title,
    "description": description,
    "inLanguage": getInLanguage(language),
    "author": authorRefWithUrl,
    "about": { "@type": "Organization", "name": getSiteName(language), "url": SITE_BASE_URL, "sameAs": SOCIAL_PROFILES },
  };
};

const buildForecastArticleSchema = (ctx: SchemaContext): Schema | null => {
  if (ctx.path !== "/segundo-turno-2026") return null;
  const url = `${getFullUrl(ctx.path)}${ctx.language === "en" ? "?lang=en" : ""}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    "headline": ctx.title,
    "description": ctx.description,
    "author": authorRefWithUrl,
    "publisher": { "@type": "Organization", "name": getSiteName(ctx.language), "url": SITE_BASE_URL },
    "datePublished": ctx.publishedTime,
    "dateModified": ctx.modifiedTime,
    "inLanguage": getInLanguage(ctx.language),
    "mainEntityOfPage": url,
    "url": url,
    "image": ctx.image || OG_IMAGE_URL,
    "genre": ctx.language === "en" ? "Electoral analysis" : "Análise eleitoral",
  };
};

export const buildPageSchemas = (ctx: SchemaContext): Schema[] =>
  [
    buildWebsiteSchema(ctx),
    buildBookSchema(ctx),
    buildPersonSchema(ctx),
    buildBreadcrumbSchema(ctx),
    buildCreativeWorkSchema(ctx),
    buildHomeFaqSchema(ctx),
    buildSpeakableSchema(ctx),
    buildProductSchema(ctx),
    buildSistemaVermeFaqSchema(ctx),
    buildHomeArticleSchema(ctx),
    buildFragmentArticleSchema(ctx),
    buildPublicacaoArticleSchema(ctx),
    buildPorqueArticleSchema(ctx),
    buildAutorProfileSchema(ctx),
    buildComunidadeSchema(ctx),
    buildForecastArticleSchema(ctx),
  ].filter((schema): schema is Schema => schema !== null);
