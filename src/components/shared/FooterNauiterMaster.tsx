import { Link } from "react-router-dom";
import { Linkedin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { AUTHOR_LINKEDIN_URL } from "@/lib/seo/constants";

const FooterNauiterMaster = () => {
  const { t, language } = useLanguage();
  
  return (
    <footer 
      className="w-full bg-void border-t border-border py-8 animate-fade-in-footer shadow-[0_-2px_10px_rgba(0,0,0,0.4)]"
    >
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/termos" className="text-muted-foreground hover:text-accent transition-colors">
              {t("footer.terms")}
            </Link>
            <Link to="/privacidade" className="text-muted-foreground hover:text-accent transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link to="/cookies" className="text-muted-foreground hover:text-accent transition-colors">
              {t("footer.cookies")}
            </Link>
            <Link to="/caderno" className="text-muted-foreground hover:text-accent transition-colors">
              {t("nav.caderno")}
            </Link>
            <Link to="/doacao" className="text-muted-foreground hover:text-accent transition-colors">
              {t("footer.donation")}
            </Link>
            <Link to="/videos" className="text-muted-foreground hover:text-accent transition-colors">
              {language === "en" ? "Videos" : "Vídeos"}
            </Link>
            <Link to="/o-nome" className="text-muted-foreground hover:text-accent transition-colors">
              {language === "en" ? "The name" : "O nome"}
            </Link>
            <Link to="/comunidade" className="text-muted-foreground hover:text-accent transition-colors">
              {language === "en" ? "Community" : "Comunidade"}
            </Link>
            <Link to="/autor" rel="author" className="text-muted-foreground hover:text-accent transition-colors">
              {language === "en" ? "Author" : "Autor"}
            </Link>
          </div>
          
          <div className="space-y-2">
            <a 
              href="https://nauitermaster.com/pt"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground transition-colors hover:text-accent inline-block"
              style={{ fontSize: 'clamp(0.85rem, 1vw, 1rem)' }}
            >
              {t("footer.copyright")}
            </a>
            <p 
              className="text-muted-foreground italic"
              style={{ fontSize: 'clamp(0.75rem, 0.9vw, 0.9rem)' }}
            >
              {t("footer.motto")}
            </p>
            <div className="pt-1">
              <a
                href={AUTHOR_LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
                style={{ fontSize: 'clamp(0.7rem, 0.85vw, 0.8rem)' }}
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                {t("footer.authorLinkedin")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterNauiterMaster;
