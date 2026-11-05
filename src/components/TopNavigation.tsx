import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const TopNavigation = () => {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 20);

      if (currentY > lastScrollY.current && currentY > 80) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = location.pathname === "/";
  const isCaderno = location.pathname.startsWith("/caderno");

  const scrollToSection = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const SectionLink = ({ id, labelKey }: { id: string; labelKey: string }) => {
    if (isHome) {
      return (
        <button
          onClick={() => scrollToSection(id)}
          className="uppercase transition-colors duration-300 text-muted-foreground hover:text-foreground"
        >
          {t(labelKey)}
        </button>
      );
    }
    return (
      <Link
        to={`/#${id}`}
        className="uppercase transition-colors duration-300 text-muted-foreground hover:text-foreground"
      >
        {t(labelKey)}
      </Link>
    );
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] h-14 md:h-16 flex items-center transition-all duration-300 ease-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      } ${
        scrolled
          ? "bg-background/90 backdrop-blur-sm border-b border-border/20"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 h-full flex items-center justify-end">
        <div className="flex items-center gap-4 md:gap-5 font-mono text-xs tracking-widest">
          <Link
            to="/"
            className={`uppercase transition-colors duration-300 ${
              isHome ? "text-accent" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t("nav.inicio")}
          </Link>
          <span className="text-border/50">|</span>

          {/* Desktop-only section links */}
          <div className="hidden md:flex items-center gap-4 md:gap-5">
            <SectionLink id="manifestos" labelKey="nav.mandamentos" />
            <span className="text-border/50">|</span>
            <SectionLink id="dossies" labelKey="nav.dossies" />
            <span className="text-border/50">|</span>
            <Link
              to="/videos"
              className={`uppercase transition-colors duration-300 ${
                location.pathname === "/videos" ? "text-accent" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {language === "en" ? "Videos" : "Vídeos"}
            </Link>
            <span className="text-border/50">|</span>
            <Link
              to="/o-nome"
              className={`uppercase transition-colors duration-300 ${
                location.pathname === "/o-nome" ? "text-accent" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {language === "en" ? "The name" : "O nome"}
            </Link>
            <span className="text-border/50">|</span>
          </div>

          <Link
            to="/caderno"
            className={`uppercase transition-colors duration-300 ${
              isCaderno
                ? "text-accent"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t("nav.caderno")}
          </Link>
          <span className="text-border/50">|</span>
          <Link
            to="/sistema-verme"
            className={`uppercase transition-colors duration-300 ${
              location.pathname === "/sistema-verme"
                ? "text-accent"
                : "text-accent/80 hover:text-accent"
            }`}
          >
            Sistema Verme
          </Link>
          <span className="text-border/50">|</span>
          <button
            onClick={() => setLanguage("pt")}
            className={`transition-colors duration-300 px-0.5 ${
              language === "pt"
                ? "text-accent"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-label="Português"
          >
            PT
          </button>
          <span className="text-border/50">|</span>
          <button
            onClick={() => setLanguage("en")}
            className={`transition-colors duration-300 px-0.5 ${
              language === "en"
                ? "text-accent"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-label="English"
          >
            EN
          </button>
        </div>
      </div>
    </nav>
  );
};

export default TopNavigation;
