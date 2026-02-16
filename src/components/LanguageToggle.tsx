import { useLanguage } from "@/contexts/LanguageContext";

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-6 right-6 md:top-6 md:right-6 top-4 right-4 z-50 flex items-center gap-0 font-mono text-xs tracking-widest bg-background/60 backdrop-blur-sm border border-border/30 px-3 py-1.5 select-none">
      <button
        onClick={() => setLanguage("pt")}
        className={`transition-colors duration-300 px-1 ${
          language === "pt" ? "text-accent" : "text-muted-foreground hover:text-foreground"
        }`}
        aria-label="Português"
      >
        PT
      </button>
      <span className="text-border mx-1">|</span>
      <button
        onClick={() => setLanguage("en")}
        className={`transition-colors duration-300 px-1 ${
          language === "en" ? "text-accent" : "text-muted-foreground hover:text-foreground"
        }`}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
};

export default LanguageToggle;
