import { useParams, Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import SEO from "@/components/SEO";
import FragmentoVideo from "@/components/caderno/FragmentoVideo";
import { AUTHOR_NAME } from "@/lib/seo/constants";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  countFragmentoWords,
  extractFragmentoMentions,
  fragmentos,
  type FragmentoBloco,
} from "@/data/caderno";

const BlocoRenderer = ({ bloco }: { bloco: FragmentoBloco }) => {
  switch (bloco.tipo) {
    case "paragrafo":
      return (
        <p className="font-mono text-base md:text-lg text-foreground/80 leading-relaxed">
          {bloco.texto}
        </p>
      );
    case "citacao":
      return (
        <blockquote className="border-l-2 border-accent pl-6 py-2 my-8">
          <p className="font-mono italic text-foreground text-lg md:text-xl leading-relaxed">
            {bloco.texto}
          </p>
          {bloco.autor && (
            <cite className="font-mono text-sm text-muted-foreground mt-2 block not-italic">
              {bloco.autor}
            </cite>
          )}
        </blockquote>
      );
    case "destaque":
      return (
        <div className="bg-card border border-border p-6 md:p-8 my-8">
          <p className="font-sans font-bold text-foreground text-lg md:text-xl leading-relaxed">
            {bloco.texto}
          </p>
        </div>
      );
    case "topicos":
      return (
        <ul className="space-y-3 my-6 pl-0">
          {bloco.itens?.map((item, i) => (
            <li key={i} className="font-mono text-sm md:text-base text-foreground/80 leading-relaxed flex gap-3">
              <span className="text-accent shrink-0 mt-2 inline-block w-1.5 h-1.5 bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "divisor":
      return <hr className="border-border my-8" />;
    default:
      return null;
  }
};

const CadernoFragmento = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();

  const fragmento = fragmentos.find((f) => f.slug === slug);
  const currentIndex = fragmentos.findIndex((f) => f.slug === slug);
  const prevFragmento = currentIndex < fragmentos.length - 1 ? fragmentos[currentIndex + 1] : null;
  const nextFragmento = currentIndex > 0 ? fragmentos[currentIndex - 1] : null;

  if (!fragmento) {
    return <Navigate to="/caderno" replace />;
  }

  const blocos = fragmento.conteudo[language];
  const isoDate = `${fragmento.data}T00:00:00+00:00`;
  const isoLastmod = fragmento.lastmod
    ? `${fragmento.lastmod}T00:00:00+00:00`
    : isoDate;

  const wordCount = countFragmentoWords(blocos);
  const mentions = extractFragmentoMentions(blocos);

  return (
    <>
      <SEO
        title={`${fragmento.titulo[language]} | ${AUTHOR_NAME}`}
        description={fragmento.descricao[language]}
        path={`/caderno/${fragmento.slug}`}
        image="/og/caderno.jpg"
        type="article"
        publishedTime={isoDate}
        modifiedTime={isoLastmod}
        tags={fragmento.tags}
        wordCount={wordCount}
        mentions={mentions}
      />
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <div className="container mx-auto px-4 pt-28 md:pt-32 pb-16 max-w-3xl flex-1">
          <Breadcrumb
            items={[
              { label: t("caderno.title"), path: "/caderno" },
              { label: fragmento.titulo[language] },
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

          <header className="mb-12">
            <span className="font-mono text-xs text-accent tracking-widest uppercase block mb-4">
              {fragmento.numero}
            </span>
            <h1 className="type-h1-long uppercase mb-4">
              {fragmento.titulo[language]}
            </h1>
            <p className="font-mono text-base md:text-lg italic text-muted-foreground mb-6">
              {fragmento.subtitulo[language]}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {fragmento.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/caderno/tag/${tag}`}
                  className="font-mono text-xs text-muted-foreground border border-border px-2 py-0.5 hover:border-accent/60 hover:text-accent transition-colors duration-200"
                >
                  {tag}
                </Link>
              ))}
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              {language === "en" ? "by " : "por "}
              <Link to="/autor" rel="author" className="text-foreground/90 hover:text-accent transition-colors">
                {AUTHOR_NAME}
              </Link>
              <span className="text-muted-foreground/60"> · <time dateTime={fragmento.data}>{fragmento.data}</time></span>
            </p>
          </header>

          {fragmento.videoUrl && (
            <FragmentoVideo url={fragmento.videoUrl} title={fragmento.titulo[language]} language={language} />
          )}

          <article className="space-y-6">
            {blocos.map((bloco, index) => (
              <BlocoRenderer key={index} bloco={bloco} />
            ))}
          </article>

          {fragmento.cta && (
            <a
              href={fragmento.cta.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center justify-center gap-2 w-full sm:w-auto font-mono text-xs tracking-[0.2em] uppercase text-accent hover:text-accent-foreground hover:bg-accent border border-accent/60 px-6 py-3 hover:border-accent transition-colors duration-300"
            >
              {fragmento.cta.label[language]}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}

          <nav className="flex items-center justify-between mt-16 pt-8 border-t border-border" aria-label="Fragment navigation">
            {prevFragmento ? (
              <Link
                to={`/caderno/${prevFragmento.slug}`}
                className="group flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span>{t("caderno.prev")}</span>
              </Link>
            ) : <span />}
            {nextFragmento ? (
              <Link
                to={`/caderno/${nextFragmento.slug}`}
                className="group flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                <span>{t("caderno.next")}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ) : <span />}
          </nav>
        </div>
        <FooterNauiterMaster />
      </div>
    </>
  );
};

export default CadernoFragmento;
