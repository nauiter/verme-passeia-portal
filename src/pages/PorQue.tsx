import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CircleDot, Film, Hash } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { EBOOK_CHECKOUT_URL } from "@/lib/seo/constants";
import { porqueBlocks, porqueLogic, porqueMeta, porqueSources, type PorqueBlock } from "@/data/porque";

const MetricGrid = ({ block }: { block: PorqueBlock }) => {
  const { language } = useLanguage();
  if (!block.metrics?.length) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
      {block.metrics.map((metric) => (
        <div key={`${block.id}-${metric.value}`} className="border border-border/40 bg-card/40 p-4 min-h-[112px] flex flex-col justify-between">
          <span className="font-sans text-2xl md:text-3xl font-bold text-accent tracking-[0.05em]">
            {metric.value}
          </span>
          <span className="font-mono text-xs text-muted-foreground leading-relaxed uppercase tracking-[0.12em]">
            {metric.label[language]}
          </span>
        </div>
      ))}
    </div>
  );
};

const ContentBlock = ({ block, index, total }: { block: PorqueBlock; index: number; total: number }) => {
  const { language } = useLanguage();
  const isClosing = index === total - 1;

  return (
    <article id={block.id} className="scroll-mt-28 border-t border-border/40 pt-10 md:pt-12 space-y-6">
      <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
        <span className="text-accent">{block.eyebrow[language]}</span>
        {!isClosing && (
          <span>
            {String(index + 1).padStart(2, "0")} / {String(total - 1).padStart(2, "0")}
          </span>
        )}
      </div>

      <div className="space-y-4">
        <h2 className="font-sans text-2xl md:text-4xl font-bold tracking-[0.15em] uppercase text-foreground leading-tight">
          {block.title[language]}
        </h2>
        <p className="font-mono text-base md:text-lg text-accent/90 leading-relaxed">
          {block.thesis[language]}
        </p>
      </div>

      <div className="space-y-5">
        {block.paragraphs[language].map((paragraph) => (
          <p key={paragraph} className="font-mono text-base md:text-lg text-foreground/80 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      <MetricGrid block={block} />

      {block.note && (
        <p className="border-l border-accent/50 pl-4 font-mono text-sm text-muted-foreground leading-relaxed">
          {block.note[language]}
        </p>
      )}
    </article>
  );
};

const PorQue = () => {
  const { language, t } = useLanguage();
  const isoDate = `${porqueMeta.published}T00:00:00+00:00`;
  const modifiedDate = `${porqueMeta.modified}T00:00:00+00:00`;
  const backLabel = language === "en" ? "Back" : "Voltar";
  const videoSoon = language === "en" ? "Coming soon" : "Em breve";
  const videoText = language === "en"
    ? "The video has not been published yet. When the URL arrives, this space becomes the player without changing the page structure."
    : "O vídeo ainda não foi publicado. Quando a URL chegar, este espaço vira exibição direta, sem mudar a estrutura da página.";
  const sourceLabel = language === "en" ? "Sources mapped" : "Fontes mapeadas";

  return (
    <>
      <SEO
        title={porqueMeta.seoTitle[language]}
        description={porqueMeta.description[language]}
        path="/por-que"
        type="article"
        publishedTime={isoDate}
        modifiedTime={modifiedDate}
        tags={[
          "medo manufaturado",
          "falácias lógicas",
          "ansiedade coletiva",
          "O Verme Passeia",
          "Nauiter Master",
        ]}
        wordCount={2050}
        mentions={["Richard Nixon", "Thomas Malthus", "Paul Ehrlich", "James Bessen", "Greenberg", "Pyszczynski", "Solomon"]}
      />
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <main className="flex-1">
          <section className="relative px-4 sm:px-6 pt-28 md:pt-32 pb-16 md:pb-24 overflow-hidden bg-background border-b border-border/30">
            <div className="container mx-auto max-w-6xl">
              <Breadcrumb items={[{ label: porqueMeta.title[language] }]} />

              <Button asChild variant="ghost" className="mb-10 border-2 border-foreground/20 hover:border-foreground/40 hover:bg-secondary font-mono text-xs tracking-[0.2em] uppercase">
                <Link to="/">
                  <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                  {backLabel}
                </Link>
              </Button>

              <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
                <header className="space-y-8">
                  <span className="font-mono text-xs tracking-[0.25em] uppercase text-accent block">
                    {porqueMeta.kicker[language]}
                  </span>
                  <h1 className="type-h1">
                    {porqueMeta.title[language]}
                  </h1>
                  <p className="font-mono text-base md:text-xl text-foreground/75 leading-relaxed max-w-3xl">
                    {porqueMeta.subtitle[language]}
                  </p>
                  <div className="flex flex-wrap gap-4 font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    <span>{porqueMeta.published}</span>
                    <span aria-hidden="true">·</span>
                    <span>{porqueMeta.readingTime[language]}</span>
                  </div>
                </header>

                <div className="relative min-h-[260px] md:aspect-video md:min-h-0 border border-accent/30 bg-card/40 overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-4 border border-border/40" />
                  <div className="absolute inset-x-0 top-1/2 h-px bg-accent/20" />
                  <div className="absolute inset-y-0 left-1/2 w-px bg-accent/20" />
                  <div className="relative z-10 text-center space-y-4 px-6">
                    <Film className="w-14 h-14 mx-auto text-accent/80" aria-hidden="true" />
                    <p className="font-sans text-2xl font-bold tracking-[0.18em] uppercase text-foreground">
                      {videoSoon}
                    </p>
                    <p className="font-mono text-sm text-muted-foreground leading-relaxed max-w-md">
                      {videoText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="px-4 sm:px-6 py-16 md:py-20 bg-card/20 border-b border-border/30">
            <div className="container mx-auto max-w-6xl grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div className="space-y-4">
                <div className="w-16 h-px bg-accent" />
                <h2 className="font-sans text-2xl md:text-4xl font-bold tracking-[0.15em] uppercase text-foreground">
                  {porqueLogic.title[language]}
                </h2>
                <p className="font-mono text-base text-foreground/75 leading-relaxed">
                  {porqueLogic.text[language]}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {porqueLogic.traps.map((trap, index) => (
                  <div key={trap[language]} className="border border-border/40 bg-background/60 p-5 min-h-[150px] flex flex-col justify-between">
                    <Hash className="w-5 h-5 text-accent/80" aria-hidden="true" />
                    <div>
                      <span className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="font-mono text-sm text-foreground/80 leading-relaxed uppercase tracking-[0.08em]">
                        {trap[language]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="px-4 sm:px-6 py-16 md:py-24">
            <div className="container mx-auto max-w-6xl grid gap-12 lg:grid-cols-[260px_1fr] lg:items-start">
              <aside className="lg:sticky lg:top-24 space-y-8">
                <div className="border border-border/40 bg-card/30 p-5">
                  <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">
                    {language === "en" ? "Map" : "Mapa"}
                  </p>
                  <nav className="space-y-3" aria-label={language === "en" ? "Page sections" : "Seções da página"}>
                    {porqueBlocks.map((block, index) => (
                      <a key={block.id} href={`#${block.id}`} className="group flex items-center gap-3 font-mono text-xs text-muted-foreground hover:text-accent transition-colors duration-300">
                        <span className="text-accent/70">{String(index + 1).padStart(2, "0")}</span>
                        <span className="leading-relaxed">{block.title[language]}</span>
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="border border-border/40 bg-card/30 p-5">
                  <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">
                    {sourceLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {porqueSources.map((source) => (
                      <span key={source} className="inline-flex items-center gap-1 border border-border/50 px-2 py-1 font-mono text-xs uppercase tracking-[0.16em] text-foreground/70">
                        <CircleDot className="w-2.5 h-2.5 text-accent" aria-hidden="true" />
                        {source}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border border-accent/50 bg-card/30 p-5 space-y-4">
                  <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent">
                    Ebook
                  </p>
                  <p className="font-mono text-sm text-foreground/80 leading-relaxed">
                    {language === "en"
                      ? "There is an exact date your money started being worth less. It wasn't bad luck. The rest of that story, and seven other fears, is in the full ebook."
                      : "Existe uma data exata em que o seu dinheiro começou a valer menos. Não foi azar. O resto dessa história, e outros sete medos, está no ebook completo."}
                  </p>
                  <a
                    href={EBOOK_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full font-mono text-xs tracking-[0.2em] uppercase text-accent hover:text-accent-foreground hover:bg-accent border border-accent/60 px-4 py-3 hover:border-accent transition-colors duration-300"
                  >
                    {language === "en" ? "Get the ebook" : "Pegar o ebook"}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </aside>

              <div className="space-y-12 md:space-y-16">
                {porqueBlocks.map((block, index) => (
                  <ContentBlock key={block.id} block={block} index={index} total={porqueBlocks.length} />
                ))}
              </div>
            </div>
          </div>
        </main>
        <FooterNauiterMaster />
      </div>
    </>
  );
};

export default PorQue;
