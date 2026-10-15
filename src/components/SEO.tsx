import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/contexts/LanguageContext';
import { OG_IMAGE_URL, SITE_BASE_URL, TWITTER_HANDLE, getFullUrl, getSiteName } from '@/lib/seo/constants';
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
  image?: string;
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
  mentions = [],
  image
}: SEOProps) => {
  const { language } = useLanguage();

  const defaultTitle = language === "en"
    ? "The Walking Worm, by Nauiter Master: Poetic-Existential Manifesto"
    : "O Verme Passeia, de Nauiter Master: Manifesto Poético-Existencial";
  const defaultDescription = language === "en"
    ? "No applause, no destination, no meaning... And still, the Worm keeps crawling."
    : "Sem aplauso, sem destino, sem sentido... Ainda assim, o Verme continua a rastejar.";

  const resolvedTitle = title || defaultTitle;
  const resolvedDescription = description || defaultDescription;
  const htmlLang = language === "en" ? "en" : "pt-BR";
  const ogLocale = language === "en" ? "en_US" : "pt_BR";
  const ogLocaleAlternate = language === "en" ? "pt_BR" : "en_US";

  const ptUrl = getFullUrl(path);
  const enUrl = `${ptUrl}?lang=en`;
  const fullUrl = language === "en" ? enUrl : ptUrl;
  const siteName = getSiteName(language);
  const ogImage = image ? new URL(image, SITE_BASE_URL).href : OG_IMAGE_URL;
  const ogImageType = new URL(ogImage).pathname.endsWith(".webp") ? "image/webp" : "image/jpeg";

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
    image: ogImage,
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
      <meta name="twitter:site" content={TWITTER_HANDLE} />
      <meta name="twitter:creator" content={TWITTER_HANDLE} />

      <meta property="og:image:secure_url" content={ogImage} />
      <meta property="og:image:type" content={ogImageType} />

      <meta name="theme-color" content="#1a1d24" />
      <meta name="author" content={siteName} />

      <meta name="geo.region" content="BR" />
      <meta name="geo.placename" content="Brasil" />

      <link rel="alternate" hrefLang="pt-BR" href={ptUrl} />
      <link rel="alternate" hrefLang="en" href={enUrl} />
      <link rel="alternate" hrefLang="x-default" href={ptUrl} />


      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {!noIndex && <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />}

      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">{JSON.stringify(schema)}</script>
      ))}
    </Helmet>
  );
};

export default SEO;
