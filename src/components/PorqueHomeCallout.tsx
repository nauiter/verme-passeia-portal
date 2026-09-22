import { Link } from "react-router-dom";
import { ArrowUpRight, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const PorqueHomeCallout = () => {
  const { language, t } = useLanguage();

  const label = language === "en" ? "Audiovisual dossier" : "Dossiê audiovisual";

  return (
    <section
      className="relative py-20 md:py-28 px-4 sm:px-6 bg-card/30 border-y border-border/30 overflow-hidden"
      aria-label={t("porque.home.aria")}
    >
      <div className="container mx-auto relative z-10">
        <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div className="relative min-h-[220px] border border-accent/20 bg-background/50 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-6 border border-border/40" />
            <div className="absolute inset-x-0 top-1/2 h-px bg-accent/20" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-accent/20" />
            <HelpCircle className="w-20 h-20 text-accent/70" aria-hidden="true" />
            <span className="absolute bottom-5 left-5 font-mono text-[10px] tracking-[0.25em] uppercase text-muted-foreground">
              {label}
            </span>
          </div>

          <div className="space-y-6">
            <div className="w-16 h-px bg-accent" />
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-accent">
              {t("porque.home.kicker")}
            </span>
            <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.15em] uppercase text-foreground">
              {t("porque.home.title")}
            </h2>
            <p className="font-mono text-base md:text-lg text-foreground/75 leading-relaxed max-w-2xl">
              {t("porque.home.subtitle")}
            </p>
            <Button asChild variant="outline" className="font-mono text-xs tracking-[0.2em] uppercase border-accent/60 text-accent hover:bg-accent hover:text-accent-foreground">
              <Link to="/por-que" aria-label={t("porque.home.ctaAria")}>
                {t("porque.home.cta")}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PorqueHomeCallout;
