import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const TopNavigation = () => {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isCaderno = location.pathname.startsWith("/caderno");
  const logoText = language === "en" ? "The Walking Worm" : "O Verme Passeia";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] h-14 md:h-16 flex items-center transition-all duration-300 ease-out ${
        scrolled
          ? "bg-background/90 backdrop-blur-sm border-b border-border/20"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-mono text-sm md:text-base tracking-widest uppercase text-foreground hover:text-accent transition-colors duration-300"
        >
          {logoText}
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-3 font-mono text-xs tracking-widest">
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
          <span className="text-border">|</span>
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
          <span className="text-border">|</span>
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
