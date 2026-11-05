import { Link } from "react-router-dom";
import { ArrowLeft, Linkedin, ExternalLink } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import FragmentoCard from "@/components/caderno/FragmentoCard";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { fragmentos } from "@/data/caderno";
import { AUTHOR_LINKEDIN_URL, AUTHOR_NAME, AUTHOR_URL } from "@/lib/seo/constants";

const Autor = () => {
  const { language, t } = useLanguage();
  const en = language === "en";

  return (
    <>
      <SEO
        title={en ? "Nauiter Master | Author of The Walking Worm" : "Nauiter Master | Autor de O Verme Passeia"}
        description={en
          ? "Nauiter Master, author of The Walking Worm: poetic existential manifesto and the Worm Notebook archive."
          : "Nauiter Master, autor de O Verme Passeia: manifesto poético existencial e arquivo do Caderno do Verme."}
        path="/autor"
        image="/og/autor.jpg"
      />
      <main id="main-content" className="min-h-screen bg-background text-foreground pt-28 md:pt-32">
        <div className="container mx-auto px-4 max-w-4xl pb-24">
          <Breadcrumb items={[{ label: en ? "Author" : "Autor" }]} />

          <header className="mb-16 space-y-6">
            <span className="font-mono text-xs text-accent tracking-widest uppercase block">
              {en ? "Author" : "Autor"}
            </span>
            <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold tracking-[0.15em] uppercase text-foreground">
              {AUTHOR_NAME}
            </h1>
            <div className="w-16 h-px bg-accent" />
            <p className="font-mono text-base text-muted-foreground leading-relaxed">
              {en
                ? "Nauiter Master is the author of The Walking Worm and of every record in the Worm Notebook."
                : "Nauiter Master é o autor de O Verme Passeia e de todos os registros do Caderno do Verme."}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={AUTHOR_URL} target="_blank" rel="me noopener" className="inline-flex items-center gap-2 font-mono text-sm text-accent hover:text-foreground transition-colors">
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                {en ? "Official website" : "Site oficial"}
              </a>
              <a href={AUTHOR_LINKEDIN_URL} target="_blank" rel="me noopener" className="inline-flex items-center gap-2 font-mono text-sm text-accent hover:text-foreground transition-colors">
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </header>

          <p className="font-mono text-sm text-foreground/75 leading-relaxed mb-12">
            {en ? "Why this name? " : "Por que esse nome? "}
            <Link to="/o-nome" className="text-accent hover:underline">
              {en ? "The meaning of The Walking Worm" : "O significado de O Verme Passeia"}
            </Link>
          </p>
          <h2 className="font-sans text-xl md:text-2xl font-bold tracking-[0.15em] uppercase text-foreground mb-8">
            {en ? "Notebooks by Nauiter Master" : "Cadernos de Nauiter Master"}
          </h2>
          <div className="space-y-8">
            {fragmentos.map((frag) => (
              <FragmentoCard key={frag.id} fragmento={frag} language={language} readMoreLabel={t("caderno.readMore")} />
            ))}
          </div>

          <div className="mt-16">
            <Button asChild variant="outline">
              <Link to="/">
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                {en ? "Back to home" : "Voltar ao início"}
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <FooterNauiterMaster />
    </>
  );
};

export default Autor;
