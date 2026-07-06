import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/contexts/LanguageContext';
import { SISTEMA_VERME_CHECKOUT_URL } from '@/data/sistemaVerme';

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  wordCount?: number;
  mentions?: string[];
}

const SEO = ({ 
  title,
  description,
  path = "/",
  noIndex = false,
  type = "website",
  publishedTime,
  modifiedTime,
  tags = [],
  wordCount,
  mentions = []
}: SEOProps) => {
  const { language } = useLanguage();
  
  const defaultTitle = language === "en"
    ? "The Walking Worm: Poetic-Existential Manifesto"
    : "O Verme Passeia: Manifesto Poético-Existencial";
  const defaultDescription = language === "en"
    ? "No applause, no destination, no meaning... And still, the Worm keeps crawling."
    : "Sem aplauso, sem destino, sem sentido... Ainda assim, o Verme continua a rastejar.";

  const resolvedTitle = title || defaultTitle;
  const resolvedDescription = description || defaultDescription;
  const htmlLang = language === "en" ? "en" : "pt-BR";
  const ogLocale = language === "en" ? "en_US" : "pt_BR";
  const ogLocaleAlternate = language === "en" ? "pt_BR" : "en_US";
  const inLanguage = language === "en" ? "en" : "pt-BR";

  const baseUrl = "https://overmepasseia.com.br";
  const fullUrl = `${baseUrl}${path}`;
  const siteName = language === "en" ? "The Walking Worm" : "O Verme Passeia";
  const ogImage = `${baseUrl}/og-image.jpg`;
  const twitterHandle = "@overmepasseia";

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": siteName,
    "url": baseUrl,
    "description": resolvedDescription,
    "inLanguage": inLanguage,
    "author": { "@type": "Person", "name": "Nauiter Master" }
  };

  const isHome = path === "/";

  const bookSchema = isHome ? {
    "@context": "https://schema.org",
    "@type": "Book",
    "name": siteName,
    "url": baseUrl,
    "author": { "@type": "Person", "name": "Nauiter Master", "url": "https://nauitermaster.com/pt" },
    "publisher": { "@type": "Person", "name": "Nauiter Master" },
    "genre": language === "en" ? "Philosophy / Existentialism" : "Filosofia / Existencialismo",
    "inLanguage": inLanguage,
    "description": language === "en"
      ? "A work born from the weight of existing without explanation. The Walking Worm doesn't offer answers, it offers company in the dark."
      : "Nascido do peso de existir sem explicação. O Verme Passeia não oferece respostas, oferece companhia na escuridão.",
    "sameAs": [
      "https://twitter.com/overmepasseia",
      "https://www.youtube.com/@overmepasseia",
      "https://www.instagram.com/overmepasseia",
      "https://www.linkedin.com/newsletters/o-verme-passeia-7322594054557388801",
      "https://www.facebook.com/profile.php?id=61581838834536",
      "https://www.reddit.com/r/oVermePasseia"
    ]
  } : null;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Nauiter Master",
    "url": "https://nauitermaster.com/pt",
    "jobTitle": language === "en" ? "Writer & Creator" : "Escritor & Criador",
    "description": language === "en"
      ? "Author of The Walking Worm, focused on experimental literature, existential poetry, and conceptual art with brutalist aesthetics."
      : "Autor de O Verme Passeia, focado em literatura experimental, poesia existencial e arte conceitual com estética brutalista.",
    "sameAs": [
      "https://twitter.com/overmepasseia",
      "https://www.youtube.com/@overmepasseia",
      "https://www.instagram.com/overmepasseia",
      "https://www.linkedin.com/newsletters/o-verme-passeia-7322594054557388801",
      "https://www.facebook.com/profile.php?id=61581838834536",
      "https://www.reddit.com/r/oVermePasseia"
    ]
  };

  const creativeWorkSchema = isHome ? {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": siteName,
    "author": { "@type": "Person", "name": "Nauiter Master" },
    "genre": ["Poetry", "Existentialism", "Philosophy", "Experimental Literature"],
    "inLanguage": inLanguage,
    "url": baseUrl,
    "description": resolvedDescription,
    "about": language === "en"
      ? ["Poetic-existential manifesto", "Isolation and survival", "Contemporary existential philosophy"]
      : ["Manifesto poético-existencial", "Isolamento e sobrevivência", "Filosofia existencial contemporânea"],
    "keywords": language === "en"
      ? "existential poetry, nihilism, literary brutalism, poetic manifesto"
      : "poesia existencial, nihilismo, brutalismo literário, manifesto poético"
  } : null;

  const faqSchema = path === "/" ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": language === "en" ? [
      {
        "@type": "Question",
        "name": "What is The Walking Worm?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Walking Worm is a work created by Nauiter Master for those who have felt the weight of existing without being able to name it. It does not explain. It accompanies."
        }
      },
      {
        "@type": "Question",
        "name": "Who is Nauiter Master?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nauiter Master is the author behind The Walking Worm, a creator focused on experimental literature, existential poetry, and conceptual art with brutalist aesthetics."
        }
      },
      {
        "@type": "Question",
        "name": "Where can I follow The Walking Worm?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can follow The Walking Worm on social media: YouTube, Instagram, Twitter/X, Facebook, LinkedIn Newsletter, and Reddit."
        }
      },
      {
        "@type": "Question",
        "name": "What are the Commandments of the Worm?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Commandments of the Worm are poetic-philosophical principles that guide the existential posture of those who crawl. They are not rules, they are recognitions."
        }
      },
      {
        "@type": "Question",
        "name": "What does it mean to be a Worm?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "To be a Worm is to accept the weight of existing without pretending it is light. It is not weakness, it is honesty in a world that demands performance."
        }
      },
      {
        "@type": "Question",
        "name": "Is The Walking Worm free?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. The Walking Worm is entirely free to read and experience. Donations are welcome but never required."
        }
      }
    ] : [
      {
        "@type": "Question",
        "name": "O que é O Verme Passeia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "O Verme Passeia é uma obra de Nauiter Master para quem já sentiu o peso de existir sem conseguir nomear. Ele não explica. Ele acompanha."
        }
      },
      {
        "@type": "Question",
        "name": "Quem é Nauiter Master?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nauiter Master é o autor por trás de O Verme Passeia, um criador focado em literatura experimental, poesia existencial e arte conceitual com estética brutalista."
        }
      },
      {
        "@type": "Question",
        "name": "Onde posso acompanhar O Verme Passeia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Você pode acompanhar O Verme Passeia nas redes sociais: YouTube, Instagram, Twitter/X, Facebook, LinkedIn Newsletter e Reddit."
        }
      },
      {
        "@type": "Question",
        "name": "O que são os Mandamentos do Verme?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Os Mandamentos do Verme são princípios poético-filosóficos que orientam a postura existencial de quem rasteja. Não são regras, são reconhecimentos."
        }
      },
      {
        "@type": "Question",
        "name": "O que significa ser Verme?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ser Verme é aceitar o peso de existir sem fingir que é leve. Não é fraqueza, é honestidade num mundo que exige performance."
        }
      },
      {
        "@type": "Question",
        "name": "O Verme Passeia é gratuito?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sim. O Verme Passeia é inteiramente gratuito para ler e experimentar. Doações são bem-vindas, mas nunca obrigatórias."
        }
      }
    ]
  } : null;

  const articleSchema = path === "/" ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": language === "en" 
      ? "The Walking Worm - Poetic-Existential Manifesto" 
      : "O Verme Passeia - Manifesto Poético-Existencial",
    "description": resolvedDescription,
    "author": { "@type": "Person", "name": "Nauiter Master", "url": "https://nauitermaster.com/pt" },
    "publisher": { "@type": "Organization", "name": siteName, "logo": { "@type": "ImageObject", "url": ogImage } },
    "datePublished": "2024-12-01",
    "dateModified": "2026-03-04",
    "mainEntityOfPage": fullUrl,
    "keywords": language === "en"
      ? "existential poetry, poetic manifesto, nihilism, literary brutalism, contemporary philosophy, experimental Brazilian literature"
      : "poesia existencial, manifesto poético, nihilismo, brutalismo literário, filosofia contemporânea, literatura experimental brasileira",
    "articleSection": language === "en" ? "Commandments" : "Mandamentos",
    "inLanguage": inLanguage,
    "contentRating": "general"
  } : null;

  const isFragment = path.startsWith("/caderno/") && path !== "/caderno";

  const breadcrumbSchema = path !== "/" ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": isFragment ? [
      { "@type": "ListItem", "position": 1, "name": language === "en" ? "Home" : "Início", "item": baseUrl },
      { "@type": "ListItem", "position": 2, "name": language === "en" ? "Worm Notebook" : "Caderno do Verme", "item": `${baseUrl}/caderno` },
      { "@type": "ListItem", "position": 3, "name": resolvedTitle, "item": fullUrl }
    ] : [
      { "@type": "ListItem", "position": 1, "name": language === "en" ? "Home" : "Início", "item": baseUrl },
      { "@type": "ListItem", "position": 2, "name": resolvedTitle, "item": fullUrl }
    ]
  } : null;

  const fragmentArticleSchema = isFragment && publishedTime ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": resolvedTitle,
    "description": resolvedDescription,
    "author": { "@type": "Person", "name": "Nauiter Master", "url": "https://nauitermaster.com/pt" },
    "publisher": { "@type": "Organization", "name": language === "en" ? "The Walking Worm" : "O Verme Passeia", "logo": { "@type": "ImageObject", "url": ogImage } },
    "datePublished": publishedTime,
    "dateModified": modifiedTime || publishedTime,
    "mainEntityOfPage": fullUrl,
    "inLanguage": inLanguage,
    "image": ogImage,
    "url": fullUrl,
    ...(wordCount ? { "wordCount": wordCount } : {}),
    ...(wordCount ? { "timeRequired": `PT${Math.ceil(wordCount / 200)}M` } : {}),
    ...(tags.length > 0 ? { "keywords": tags.join(", ") } : {}),
    "isPartOf": {
      "@type": "Blog",
      "name": language === "en" ? "Worm Notebook" : "Caderno do Verme",
      "url": `${baseUrl}/caderno`,
      "description": language === "en"
        ? "Philosophical records, research and fragments from The Walking Worm archive."
        : "Registros filosóficos, pesquisas e fragmentos do arquivo de O Verme Passeia."
    },
    "about": tags.map(tag => ({ "@type": "Thing", "name": tag })),
    ...(mentions.length > 0 ? {
      "mentions": mentions.map(m => ({ "@type": "Person", "name": m }))
    } : {}),
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "blockquote", ".destaque-text", "article p:first-of-type"]
    }
  } : null;

  const isPublicacao = path.startsWith("/publicacoes/");
  const publicacaoArticleSchema = isPublicacao && publishedTime ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": resolvedTitle,
    "description": resolvedDescription,
    "author": { "@type": "Person", "name": "Nauiter Master", "url": "https://nauitermaster.com/pt" },
    "publisher": { "@type": "Organization", "name": siteName, "logo": { "@type": "ImageObject", "url": ogImage } },
    "datePublished": publishedTime,
    "dateModified": modifiedTime || publishedTime,
    "mainEntityOfPage": fullUrl,
    "inLanguage": inLanguage,
    "image": ogImage,
    "url": fullUrl
  } : null;

  const speakableSchema = path === "/" ? {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": [".hero-title", ".quote-text", ".mandamento-text", ".reflections-text", ".entrada-text", ".hidra-text"]
    },
    "url": fullUrl
  } : null;

  const isSistemaVerme = path === "/sistema-verme";

  const productSchema = isSistemaVerme ? {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Sistema Verme",
    "description": resolvedDescription,
    "brand": { "@type": "Brand", "name": "Nauiter Master" },
    "url": fullUrl,
    "image": ogImage,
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
        "applicableCountry": "BR"
      }
    }
  } : null;

  const sistemaVermeFaqSchema = isSistemaVerme ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "O que é o Sistema Verme?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "É um framework de produção de conteúdo para criadores solo de YouTube: thumbnail orientado a dado, roteiro em 3 atos, metadados e pipeline de produção, testado em canal real sem equipe."
        }
      },
      {
        "@type": "Question",
        "name": "Preciso de equipe ou editor para aplicar o Sistema Verme?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Não. O sistema foi construído para ser aplicado por um criador sozinho, sem editor, redator ou agência contratados."
        }
      },
      {
        "@type": "Question",
        "name": "Qual o preço do Sistema Verme e como funciona a garantia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "R$ 97,90 à vista ou em até 3x, com garantia incondicional de 7 dias e reembolso total."
        }
      },
      {
        "@type": "Question",
        "name": "Por quanto tempo tenho acesso ao Sistema Verme?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Acesso sem prazo: o conteúdo e suas atualizações ficam liberados permanentemente após a compra."
        }
      }
    ]
  } : null;

  return (
    <Helmet>
      <html lang={htmlLang} />
      <title>{resolvedTitle}</title>
      <meta name="title" content={resolvedTitle} />
      <meta name="description" content={resolvedDescription} />
      <link rel="canonical" href={fullUrl} />
      
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={siteName} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content={ogLocale} />
      <meta property="og:locale:alternate" content={ogLocaleAlternate} />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={siteName} />
      <meta name="twitter:site" content={twitterHandle} />
      <meta name="twitter:creator" content={twitterHandle} />
      
      <meta property="og:image:secure_url" content={ogImage} />
      <meta property="og:image:type" content="image/jpeg" />
      
      <meta name="theme-color" content="#1a1d24" />
      <meta name="keywords" content={
        tags.length > 0
          ? `${tags.join(", ")}, ${language === "en"
              ? "poetry, existentialism, philosophy, brutalism, melancholy, experimental literature, Nauiter Master"
              : "poesia, existencialismo, filosofia, brutalismo, melancolia, literatura experimental, Nauiter Master"}`
          : language === "en"
            ? "poetry, existentialism, philosophy, brutalism, melancholy, experimental literature, conceptual art, worm, manifesto, nihilism, contemporary poetry, literary brutalism, dark poetry, underground literature, Nauiter Master"
            : "poesia, existencialismo, filosofia, brutalismo, melancolia, literatura experimental, arte conceitual, verme, manifesto, nihilismo, poesia contemporânea brasileira, literatura experimental brasileira, brutalismo literário, poesia melancólica, manifesto artístico, filosofia existencial, poesia dark, literatura underground, Nauiter Master"
      } />
      <meta name="author" content={siteName} />
      <meta name="language" content={language === "en" ? "English" : "Portuguese"} />
      <meta name="rating" content="general" />
      
      <meta name="geo.region" content="BR" />
      <meta name="geo.placename" content="Brasil" />
      
      <link rel="alternate" hrefLang="pt-BR" href={fullUrl} />
      <link rel="alternate" hrefLang="x-default" href={fullUrl} />
      
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {!noIndex && <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />}
      
      <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      {bookSchema && <script type="application/ld+json">{JSON.stringify(bookSchema)}</script>}
      <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
      {breadcrumbSchema && <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>}
      {creativeWorkSchema && <script type="application/ld+json">{JSON.stringify(creativeWorkSchema)}</script>}
      {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
      {speakableSchema && <script type="application/ld+json">{JSON.stringify(speakableSchema)}</script>}
      {productSchema && <script type="application/ld+json">{JSON.stringify(productSchema)}</script>}
      {sistemaVermeFaqSchema && <script type="application/ld+json">{JSON.stringify(sistemaVermeFaqSchema)}</script>}
      {articleSchema && <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>}
      {fragmentArticleSchema && <script type="application/ld+json">{JSON.stringify(fragmentArticleSchema)}</script>}
      {publicacaoArticleSchema && <script type="application/ld+json">{JSON.stringify(publicacaoArticleSchema)}</script>}
    </Helmet>
  );
};

export default SEO;
