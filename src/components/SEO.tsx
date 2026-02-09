import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
}

const SEO = ({ 
  title = "O Verme Passeia | Nauiter Master",
  description = "Sem aplauso, sem destino, sem sentido... Ainda assim, o Verme continua a rastejar.",
  path = "/",
  noIndex = false,
  type = "website",
  publishedTime,
  modifiedTime
}: SEOProps) => {
  const baseUrl = "https://overmepasseia.com.br";
  const fullUrl = `${baseUrl}${path}`;
  const siteName = "O Verme Passeia";
  const ogImage = `${baseUrl}/og-image.jpg`;
  const twitterHandle = "@overmepasseia";

  // Structured Data (JSON-LD) for better SEO
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": siteName,
    "url": baseUrl,
    "description": description,
    "inLanguage": "pt-BR",
    "author": {
      "@type": "Person",
      "name": "O Verme Passeia"
    }
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": siteName,
    "url": baseUrl,
    "logo": ogImage,
    "sameAs": [
      "https://twitter.com/overmepasseia",
      "https://www.youtube.com/@overmepasseia",
      "https://www.instagram.com/overmepasseia",
      "https://www.linkedin.com/newsletters/o-verme-passeia-7322594054557388801",
      "https://www.facebook.com/profile.php?id=61581838834536",
      "https://www.reddit.com/r/oVermePasseia"
    ]
  };

  const creativeWorkSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": "O Verme Passeia",
    "author": {
      "@type": "Person",
      "name": "Nauiter Master"
    },
    "genre": ["Poetry", "Existentialism", "Philosophy", "Experimental Literature"],
    "inLanguage": "pt-BR",
    "url": baseUrl,
    "description": description,
    "about": [
      "Manifesto poético-existencial",
      "Isolamento e sobrevivência",
      "Filosofia existencial contemporânea"
    ],
    "keywords": "poesia existencial, nihilismo, brutalismo literário, manifesto poético"
  };

  // Mandamentos content for SEO (used in ItemList and Speakable)
  const mandamentos = [
    "Não há grandeza no espetáculo. Há apenas verdade no silêncio.",
    "O concreto não mente. Ele envelhece, racha, desmorona e ainda assim permanece.",
    "Rastejamos não por fraqueza, mas por escolha. O chão conhece mais segredos que o céu.",
    "A beleza não precisa ser vista para existir. Ela sobrevive melhor assim.",
    "O Verme não busca redenção. Ele aceita o peso de existir sem propósito.",
    "Não há pressa no rastejar. O destino chega para quem espera e para quem corre.",
    "A solidão não é ausência. É a presença mais honesta que existe.",
    "Não confie na luz que ilumina demais. O que brilha, cega.",
    "O silêncio não é vazio. É o único lugar onde a verdade respira.",
    "Ser Verme não é destino. É escolha. É a única liberdade que resta.",
  ];

  // ItemList Schema for Mandamentos - better rich snippets
  const itemListSchema = path === "/" ? {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Os 10 Mandamentos do Verme",
    "description": "Declarações filosóficas sobre existência, silêncio e sobrevivência",
    "numberOfItems": mandamentos.length,
    "itemListElement": mandamentos.map((mandamento, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": `Mandamento ${index + 1}`,
      "description": mandamento
    }))
  } : null;

  // Speakable Schema for Voice Search / GEO
  const speakableSchema = path === "/" ? {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": [
        ".hero-title",
        ".quote-text",
        ".mandamento-text"
      ]
    },
    "url": fullUrl
  } : null;

  // Article Schema for better GEO (Generative Engine Optimization)
  const articleSchema = path === "/" ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "O Verme Passeia - Manifesto Poético-Existencial",
    "description": description,
    "author": {
      "@type": "Person",
      "name": "Nauiter Master",
      "url": "https://nauitermaster.com/pt"
    },
    "publisher": {
      "@type": "Organization",
      "name": siteName,
      "logo": {
        "@type": "ImageObject",
        "url": ogImage
      }
    },
    "datePublished": "2024-12-01",
    "dateModified": "2025-02-09",
    "mainEntityOfPage": fullUrl,
    "keywords": "poesia existencial, manifesto poético, nihilismo, brutalismo literário, filosofia contemporânea, literatura experimental brasileira",
    "articleSection": "Mandamentos",
    "inLanguage": "pt-BR",
    "contentRating": "general"
  } : null;

  const faqSchema = path === "/" ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "O que é O Verme Passeia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "O Verme Passeia é um manifesto poético-existencial criado por Nauiter Master. Uma obra que explora temas de isolamento, sobrevivência silenciosa e filosofia existencial contemporânea através de poesia e prosa experimental."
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
      }
    ]
  } : null;

  const breadcrumbSchema = path !== "/" ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": title,
        "item": fullUrl
      }
    ]
  } : null;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <html lang="pt-BR" />
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <link rel="canonical" href={fullUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={siteName} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="pt_BR" />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={siteName} />
      <meta name="twitter:site" content={twitterHandle} />
      <meta name="twitter:creator" content={twitterHandle} />
      
      {/* Instagram / WhatsApp Preview */}
      <meta property="og:image:secure_url" content={ogImage} />
      <meta property="og:image:type" content="image/jpeg" />
      
      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#1a1d24" />
      <meta name="keywords" content="poesia, existencialismo, filosofia, brutalismo, melancolia, literatura experimental, arte conceitual, verme, manifesto, nihilismo, poesia contemporânea brasileira, literatura experimental brasileira, brutalismo literário, poesia melancólica, manifesto artístico, filosofia existencial, poesia dark, literatura underground, Nauiter Master" />
      <meta name="author" content="O Verme Passeia" />
      <meta name="language" content="Portuguese" />
      <meta name="revisit-after" content="7 days" />
      <meta name="rating" content="general" />
      
      {/* Geo Tags */}
      <meta name="geo.region" content="BR" />
      <meta name="geo.placename" content="Brasil" />
      
      {/* Language Alternates */}
      <link rel="alternate" hrefLang="pt-BR" href={fullUrl} />
      <link rel="alternate" hrefLang="x-default" href={fullUrl} />
      
      {/* No Index for specific pages */}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {!noIndex && <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />}
      
      {/* Structured Data - JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(websiteSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      {breadcrumbSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      )}
      <script type="application/ld+json">
        {JSON.stringify(creativeWorkSchema)}
      </script>
      {faqSchema && (
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      )}
      {itemListSchema && (
        <script type="application/ld+json">
          {JSON.stringify(itemListSchema)}
        </script>
      )}
      {speakableSchema && (
        <script type="application/ld+json">
          {JSON.stringify(speakableSchema)}
        </script>
      )}
      {articleSchema && (
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
