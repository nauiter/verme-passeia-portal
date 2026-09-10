import type { Language } from "@/contexts/LanguageContext";

export const SITE_BASE_URL = "https://overmepasseia.com.br";
export const OG_IMAGE_URL = `${SITE_BASE_URL}/og-image.jpg`;
export const TWITTER_HANDLE = "@overmepasseia";

export const AUTHOR_NAME = "Nauiter Master";
export const AUTHOR_URL = "https://nauitermaster.com/pt";

export const SOCIAL_PROFILES = [
  "https://twitter.com/overmepasseia",
  "https://www.youtube.com/@overmepasseia",
  "https://www.instagram.com/overmepasseia",
  "https://www.linkedin.com/newsletters/o-verme-passeia-7322594054557388801",
  "https://www.facebook.com/profile.php?id=61581838834536",
  "https://www.reddit.com/user/Particular-Tension90",
];

export const getSiteName = (language: Language) =>
  language === "en" ? "The Walking Worm" : "O Verme Passeia";

export const getFullUrl = (path: string) => `${SITE_BASE_URL}${path}`;
