import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";
import { fragmentos } from "@/data/caderno";
import { ArrowLeft, ArrowRight } from "lucide-react";

const Caderno = () => {
  const { language, t } = useLanguage();

  return (
    <>
      <SEO
        title={language === "en" ? "Worm Notebook | The Walking Worm" : "Caderno do Verme | O Verme Passeia"}
        description={language === "en"
          ? "Philosophical records, research and fragments from The Walking Worm archive."
          : "Registros filosóficos, pesquisas e fragmentos do arquivo de O Verme Passeia."}
        path="/caderno"
      />
      <LanguageToggle />
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <div className="container mx-auto px-4 py-16 max-w-4xl flex-1">
          <Breadcrumb items={[{ label: t("caderno.title") }]} />

          <Link to="/">
            <Button
              variant="ghost"
              className="mb-8 border-2 border-foreground/20 hover:border-foreground/40 hover:bg-secondary"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t("notFound.button")}
            </Button>
          </Link>

          <header className="mb-16">
            <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.15em] uppercase text-foreground mb-4">
              {t("caderno.title")}
            </h1>
            <p className="font-mono text-base text-muted-foreground">
              {t("caderno.subtitle")}
            </p>
          </header>

          <div className="space-y-8">
            {fragmentos.map((frag) => (
              <Link
                key={frag.id}
                to={`/caderno/${frag.slug}`}
                className="block group border border-border hover:border-accent/40 bg-card p-6 md:p-8 transition-all duration-300"
              >
                <span className="text-accent font-mono text-xs tracking-widest uppercase">
                  {frag.numero}
                </span>
                <h2 className="font-sans text-xl md:text-2xl font-bold text-foreground mt-2 mb-3 group-hover:text-accent transition-colors duration-300">
                  {frag.titulo[language]}
                </h2>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed mb-4">
                  {frag.descricao[language]}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground/60">
                    {frag.data}
                  </span>
                  <span className="font-mono text-xs text-accent flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {t("caderno.readMore")}
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <FooterNauiterMaster />
      </div>
    </>
  );
};

export default Caderno;
