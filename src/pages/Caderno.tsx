import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import FragmentoCard from "@/components/caderno/FragmentoCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { fragmentos } from "@/data/caderno";
import { ArrowLeft } from "lucide-react";

const Caderno = () => {
  const { language, t } = useLanguage();

  return (
    <>
      <SEO
        title={language === "en" ? "Worm Notebook | Nauiter Master" : "Caderno do Verme | Nauiter Master"}
        description={language === "en"
          ? "Philosophical records by Nauiter Master in The Walking Worm archive."
          : "Registros filosóficos de Nauiter Master no arquivo de O Verme Passeia."}
        path="/caderno"
        image="/og/caderno.jpg"
      />
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <div className="container mx-auto px-4 pt-28 md:pt-32 pb-16 max-w-4xl flex-1">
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
              <FragmentoCard
                key={frag.id}
                fragmento={frag}
                language={language}
                readMoreLabel={t("caderno.readMore")}
              />
            ))}
          </div>
        </div>
        <FooterNauiterMaster />
      </div>
    </>
  );
};

export default Caderno;
