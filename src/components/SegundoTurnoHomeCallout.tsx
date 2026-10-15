import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import LazyImage from "@/components/shared/LazyImage";
import { useLanguage } from "@/contexts/LanguageContext";
import { forecast } from "@/data/segundoTurno2026";

const SegundoTurnoHomeCallout = () => {
  const { language } = useLanguage();
  return (
    <div className="py-20 md:py-28 px-4 sm:px-6 bg-background border-t border-border/30">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 items-center gap-8 md:gap-12">
        <Link to={forecast.path} aria-label={forecast.title[language]} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
          <LazyImage src={forecast.cover} srcSet={`${forecast.coverSmall} 800w, ${forecast.cover} 1376w`} sizes="(max-width: 768px) 100vw, 500px" alt={forecast.alt[language]} width={1376} height={768} className="w-full h-auto" />
        </Link>
        <div className="space-y-5 min-w-0">
          <p className="font-mono text-xs text-accent uppercase">Silo 18 · {language === "en" ? "Electoral dossier" : "Dossiê eleitoral"} · <time dateTime={forecast.date}>15/10/2026</time></p>
          <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground uppercase">{language === "en" ? "Brazil's 2026 runoff" : "Segundo Turno 2026"}</h2>
          <p className="font-mono text-base text-foreground/80 leading-relaxed">{forecast.intro[language]}</p>
          <Button asChild variant="outline" className="font-mono uppercase text-xs border-accent/60 text-accent hover:bg-accent hover:text-accent-foreground">
            <Link to={forecast.path}>{language === "en" ? "Read analysis" : "Ler análise"}<ArrowUpRight className="w-4 h-4" aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SegundoTurnoHomeCallout;