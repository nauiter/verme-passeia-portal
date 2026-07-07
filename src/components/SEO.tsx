import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/contexts/LanguageContext';
import { OG_IMAGE_URL, TWITTER_HANDLE, getFullUrl, getSiteName } from '@/lib/seo/constants';
import { buildPageSchemas } from '@/lib/seo/schemas';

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

  const fullUrl = getFullUrl(path);
  const siteName = getSiteName(language);

  const baseKeywords = language === "en"
    ? "poetry, existentialism, philosophy, brutalism, melancholy, experimental literature, Nauiter Master"
    : "poesia, existencialismo, filosofia, brutalismo, melancolia, literatura experimental, Nauiter Master";
  const defaultKeywords = language === "en"
    ? "poetry, existentialism, philosophy, brutalism, melancholy, experimental literature, conceptual art, worm, manifesto, nihilism, contemporary poetry, literary brutalism, dark poetry, underground literature, Nauiter Master"
    : "poesia, existencialismo, filosofia, brutalismo, melancolia, literatura experimental, arte conceitual, verme, manifesto, nihilismo, poesia contemporânea brasileira, literatura experimental brasileira, brutalismo literário, poesia melancólica, manifesto artístico, filosofia existencial, poesia dark, literatura underground, Nauiter Master";
  const keywords = tags.length > 0 ? `${tags.join(", ")}, ${baseKeywords}` : defaultKeywords;

  const schemas = buildPageSchemas({
    language,
    path,
    title: resolvedTitle,
    description: resolvedDescription,
    publishedTime,
    modifiedTime,
    tags,
    wordCount,
    mentions,
  });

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
      <meta property="og:image" content={OG_IMAGE_URL} />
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
      <meta name="twitter:image" content={OG_IMAGE_URL} />
      <meta name="twitter:image:alt" content={siteName} />
      <meta name="twitter:site" content={TWITTER_HANDLE} />
      <meta name="twitter:creator" content={TWITTER_HANDLE} />

      <meta property="og:image:secure_url" content={OG_IMAGE_URL} />
      <meta property="og:image:type" content="image/jpeg" />

      <meta name="theme-color" content="#1a1d24" />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={siteName} />
      <meta name="language" content={language === "en" ? "English" : "Portuguese"} />
      <meta name="rating" content="general" />

      <meta name="geo.region" content="BR" />
      <meta name="geo.placename" content="Brasil" />

      <link rel="alternate" hrefLang="pt-BR" href={fullUrl} />
      <link rel="alternate" hrefLang="x-default" href={fullUrl} />

      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {!noIndex && <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />}

      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">{JSON.stringify(schema)}</script>
      ))}
    </Helmet>
  );
};

export default SEO;
