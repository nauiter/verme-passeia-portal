import type { Language } from "@/contexts/LanguageContext";

export const SITE_BASE_URL = "https://overmepasseia.com.br";
export const OG_IMAGE_URL = `${SITE_BASE_URL}/og-image.jpg`;
export const DONATION_URL = "https://nubank.com.br/cobrar/5y9wt/698f9ce6-301d-4e93-8add-5271edb85d4b";
export const EBOOK_CHECKOUT_URL = "https://pay.kiwify.com.br/uv4fbaB";
export const TWITTER_HANDLE = "@overmepasseia";

export const AUTHOR_NAME = "Nauiter Master";
export const AUTHOR_URL = "https://nauitermaster.com/pt";
export const AUTHOR_LINKEDIN_URL = "https://www.linkedin.com/in/nauiter-master-678a71144/";

export const SOCIAL_PROFILES = [
  "https://twitter.com/overmepasseia",
  "https://www.youtube.com/@overmepasseia",
  "https://www.instagram.com/overmepasseia",
  "https://www.linkedin.com/newsletters/o-verme-passeia-7322594054557388801",
  "https://www.facebook.com/profile.php?id=61581838834536",
  "https://www.reddit.com/user/Particular-Tension90",
];

/**
 * Perfis do autor: redes do projeto mais o perfil pessoal do Nauiter Master.
 * Usado no schema Person para reforçar a identidade do autor nos buscadores.
 */
export const AUTHOR_PROFILES = [...SOCIAL_PROFILES, AUTHOR_LINKEDIN_URL];

export const getSiteName = (language: Language) =>
  language === "en" ? "The Walking Worm" : "O Verme Passeia";

export const getFullUrl = (path: string) => `${SITE_BASE_URL}${path}`;
