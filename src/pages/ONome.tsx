import { Link } from "react-router-dom";
import { ArrowLeft, Moon } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { oNomeCreator, oNomeFaq, oNomeMeta, oNomeOrigin, oNomeReadings, oNomeVoice } from "@/data/oNome";

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-sans text-2xl md:text-4xl font-bold tracking-[0.15em] uppercase text-foreground leading-tight">
    {children}
  </h2>
);

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="font-mono text-base md:text-lg text-foreground/80 leading-relaxed">{children}</p>
);

const ONome = () => {
  const { language } = useLanguage();
  const en = language === "en";
  const iso = `${oNomeMeta.published}T00:00:00+00:00`;

  return (
    <>
      <SEO
        title={oNomeMeta.seoTitle[language]}
        description={oNomeMeta.description[language]}
        path="/o-nome"
        type="article"
        publishedTime={iso}
        modifiedTime={iso}
        tags={oNomeMeta.keywords}
        wordCount={650}
        mentions={["João Ricardo", "João Apolinário"]}
      />
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <main className="flex-1">
          <section className="relative px-4 sm:px-6 pt-28 md:pt-32 pb-16 md:pb-20 border-b border-border/30">
            <div className="container mx-auto max-w-4xl">
              <Breadcrumb items={[{ label: oNomeMeta.title[language] }]} />
              <Button asChild variant="ghost" className="mb-10 border-2 border-foreground/20 hover:border-foreground/40 hover:bg-secondary font-mono text-xs tracking-[0.2em] uppercase">
                <Link to="/">
                  <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                  {en ? "Back" : "Voltar"}
                </Link>
              </Button>
              <header className="space-y-8">
                <span className="font-mono text-xs tracking-[0.25em] uppercase text-accent flex items-center gap-3">
                  <Moon className="w-4 h-4" aria-hidden="true" />
                  {oNomeMeta.kicker[language]}
                </span>
                <h1 className="font-sans text-4xl sm:text-5xl md:text-7xl font-bold tracking-[0.12em] uppercase text-foreground leading-none">
                  {en ? "The Walking Worm" : "O Verme Passeia"}
                  <span className="block mt-4 text-2xl sm:text-3xl md:text-4xl text-foreground/70">
                    {oNomeMeta.title[language]}
                  </span>
                </h1>
                <p className="font-mono text-base md:text-xl text-foreground/75 leading-relaxed">
                  {oNomeMeta.intro[language]}
                </p>
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
                  {en ? "by" : "por"}{" "}
                  <Link to="/autor" rel="author" className="text-accent hover:underline">Nauiter Master</Link>
                </p>
              </header>
            </div>
          </section>

          <div className="px-4 sm:px-6 py-16 md:py-24">
            <div className="container mx-auto max-w-4xl space-y-16">
              <article className="space-y-6">
                <div className="w-16 h-px bg-accent" />
                <H2>{oNomeOrigin.title[language]}</H2>
                {oNomeOrigin.paragraphs[language].map((p) => <P key={p}>{p}</P>)}
              </article>

              <article className="space-y-8">
                <div className="w-16 h-px bg-accent" />
                <H2>{en ? "Three readings of the line" : "As três leituras da frase"}</H2>
                <div className="grid gap-4 md:grid-cols-3">
                  {oNomeReadings.map((r, i) => (
                    <div key={r.title.pt} className="border border-border/40 bg-card/40 p-6 space-y-4">
                      <span className="font-mono text-xs tracking-[0.2em] text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="font-sans text-lg font-bold tracking-[0.15em] uppercase text-foreground">{r.title[language]}</h3>
                      <p className="font-mono text-sm text-foreground/75 leading-relaxed">{r.text[language]}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="space-y-6">
                <div className="w-16 h-px bg-accent" />
                <H2>{oNomeVoice.title[language]}</H2>
                {oNomeVoice.paragraphs[language].map((p) => <P key={p}>{p}</P>)}
              </article>

              <article className="space-y-6 border-l border-accent/50 pl-6">
                <H2>{oNomeCreator.title[language]}</H2>
                <P>{oNomeCreator.text[language]}</P>
                <Link to="/autor" rel="author" className="font-mono text-xs tracking-[0.2em] uppercase text-accent hover:underline">
                  {en ? "About Nauiter Master" : "Sobre Nauiter Master"}
                </Link>
              </article>

              <section className="space-y-6" aria-labelledby="faq-o-nome">
                <div className="w-16 h-px bg-accent" />
                <h2 id="faq-o-nome" className="font-sans text-2xl md:text-4xl font-bold tracking-[0.15em] uppercase text-foreground">
                  {en ? "Frequently asked questions" : "Perguntas frequentes"}
                </h2>
                <div className="space-y-3">
                  {oNomeFaq.map((f) => (
                    <details key={f.q.pt} className="group border border-border/40 bg-card/30 p-5">
                      <summary className="cursor-pointer font-mono text-sm md:text-base text-foreground uppercase tracking-[0.08em]">
                        {f.q[language]}
                      </summary>
                      <p className="mt-4 font-mono text-sm md:text-base text-foreground/75 leading-relaxed">{f.a[language]}</p>
                    </details>
                  ))}
                </div>
              </section>

              <footer className="border-t border-border/40 pt-12 text-center space-y-4">
                <p className="font-mono text-base md:text-lg italic text-foreground/70">
                  {en ? "No applause. No destination. No meaning. But the Worm does not stop." : "Sem aplauso. Sem destino. Sem sentido. Mas o Verme não para."}
                </p>
                <p className="font-sans text-2xl font-bold tracking-[0.2em] uppercase text-accent">
                  {en ? "Be Worm." : "Seja Verme."}
                </p>
              </footer>
            </div>
          </div>
        </main>
        <FooterNauiterMaster />
      </div>
    </>
  );
};

export default ONome;
