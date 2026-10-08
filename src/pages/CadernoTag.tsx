import { useParams, Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import FragmentoCard from "@/components/caderno/FragmentoCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { fragmentos } from "@/data/caderno";

const CadernoTag = () => {
  const { tag } = useParams<{ tag: string }>();
  const { language, t } = useLanguage();

  if (!tag) return <Navigate to="/caderno" replace />;

  const filtrados = fragmentos.filter((f) => f.tags.includes(tag));

  if (filtrados.length === 0) return <Navigate to="/caderno" replace />;

  const tagLabel = tag.charAt(0).toUpperCase() + tag.slice(1);

  const title = language === "en"
    ? `${tagLabel} | Worm Notebook | The Walking Worm`
    : `${tagLabel} | Caderno do Verme | O Verme Passeia`;

  const description = language === "en"
    ? `Fragments about ${tagLabel} by Nauiter Master in The Walking Worm archive. ${filtrados.length} record${filtrados.length !== 1 ? "s" : ""}.`
    : `Fragmentos sobre ${tagLabel} de Nauiter Master no arquivo de O Verme Passeia. ${filtrados.length} registro${filtrados.length !== 1 ? "s" : ""}.`;

  return (
    <>
      <SEO
        title={title}
        description={description}
        path={`/caderno/tag/${tag}`}
        image="/og/caderno.jpg"
        tags={[tag]}
      />
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <div className="container mx-auto px-4 pt-28 md:pt-32 pb-16 max-w-4xl flex-1">
          <Breadcrumb
            items={[
              { label: t("caderno.title"), path: "/caderno" },
              { label: tagLabel },
            ]}
          />

          <Link to="/caderno">
            <Button
              variant="ghost"
              className="mb-8 border-2 border-foreground/20 hover:border-foreground/40 hover:bg-secondary"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t("caderno.back")}
            </Button>
          </Link>

          <header className="mb-16">
            <span className="font-mono text-xs text-accent tracking-widest uppercase block mb-4">
              {language === "en" ? "TAG" : "ETIQUETA"}
            </span>
            <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold tracking-[0.15em] uppercase text-foreground mb-4">
              {tagLabel}
            </h1>
            <p className="font-mono text-base text-muted-foreground">
              {filtrados.length} {language === "en"
                ? `fragment${filtrados.length !== 1 ? "s" : ""}`
                : `fragmento${filtrados.length !== 1 ? "s" : ""}`}
            </p>
          </header>

          <div className="space-y-8">
            {filtrados.map((frag) => (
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

export default CadernoTag;
