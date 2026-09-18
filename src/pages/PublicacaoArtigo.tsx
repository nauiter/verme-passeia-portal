import { useParams, Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import LazyImage from "@/components/shared/LazyImage";
import { useLanguage } from "@/contexts/LanguageContext";
import { artigos, type ArtigoBloco } from "@/data/publicacoes";
import publicacaoInpi from "@/assets/publicacao-inpi.webp";
import publicacaoInpiSm from "@/assets/publicacao-inpi-800w.webp";

const BlocoRenderer = ({ bloco }: { bloco: ArtigoBloco }) => {
  switch (bloco.tipo) {
    case "p":
      return (
        <p className="font-mono text-base md:text-lg text-foreground/80 leading-relaxed">
          {bloco.texto}
        </p>
      );
    case "h2":
      return (
        <div className="pt-6">
          <div className="w-12 h-px bg-accent mb-4" />
          <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-[0.15em] uppercase text-foreground">
            {bloco.texto}
          </h2>
        </div>
      );
    case "h3":
      return (
        <h3 className="font-sans text-xl md:text-2xl font-bold tracking-[0.05em] text-foreground pt-4">
          {bloco.texto}
        </h3>
      );
    case "lista":
      return (
        <ul className="space-y-3 my-2 pl-0">
          {bloco.itens.map((item, i) => (
            <li
              key={i}
              className="font-mono text-base md:text-lg text-foreground/80 leading-relaxed flex gap-3"
            >
              <span className="text-accent shrink-0 mt-2 inline-block w-1.5 h-1.5 bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "meta":
      return (
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
          {bloco.texto}
        </p>
      );
    default:
      return null;
  }
};

const PublicacaoArtigo = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();

  const artigo = artigos.find((a) => a.slug === slug);
  if (!artigo) return <Navigate to="/" replace />;

  const blocos = artigo.conteudo[language];
  const isoDate = `${artigo.data}T00:00:00+00:00`;
  const backLabel = language === "en" ? "Back" : "Voltar";
  const publicacoesLabel = t("publicacoes.title") || "Publicações";

  return (
    <>
      <SEO
        title={`${artigo.titulo[language]} | ${language === "en" ? "The Walking Worm" : "O Verme Passeia"}`}
        description={artigo.subtitulo[language]}
        path={`/publicacoes/${artigo.slug}`}
        type="article"
        publishedTime={isoDate}
        modifiedTime={isoDate}
      />
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <div className="container mx-auto px-4 sm:px-6 pt-28 md:pt-32 pb-16 max-w-4xl flex-1">
          <Breadcrumb
            items={[
              { label: publicacoesLabel, path: "/#about" },
              { label: artigo.titulo[language] },
            ]}
          />

          <Link to="/#about">
            <Button
              variant="ghost"
              className="mb-8 border-2 border-foreground/20 hover:border-foreground/40 hover:bg-secondary font-mono text-xs tracking-[0.2em] uppercase"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {backLabel}
            </Button>
          </Link>

          <header className="mb-10">
            <span className="font-mono text-xs text-accent tracking-[0.2em] uppercase block mb-6">
              {artigo.kicker[language]}
            </span>
            <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.05em] text-foreground leading-tight mb-6">
              {artigo.titulo[language]}
            </h1>
            <p className="font-mono text-base md:text-lg text-foreground/70 leading-relaxed">
              {artigo.subtitulo[language]}
            </p>
            <div className="flex flex-wrap gap-4 mt-6 font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
              <span>{artigo.data}</span>
              <span aria-hidden="true">·</span>
              <span>{artigo.tempoLeitura[language]}</span>
            </div>
          </header>

          <figure className="relative aspect-video overflow-hidden border border-border/40 mb-16">
            <LazyImage
              src={publicacaoInpi}
              srcSet={`${publicacaoInpiSm} 800w, ${publicacaoInpi} 1672w`}
              sizes="(max-width: 768px) 100vw, 768px"
              alt={artigo.capaAlt[language]}
              width="1600"
              height="900"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
          </figure>

          <article className="space-y-6 max-w-3xl">
            {blocos.map((bloco, index) => (
              <BlocoRenderer key={index} bloco={bloco} />
            ))}
          </article>

          <div className="mt-16 pt-8 border-t border-border/40">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
              Nauiter Master · AI Strategist, Digital Artist & Automation
            </p>
          </div>
        </div>
        <FooterNauiterMaster />
      </div>
    </>
  );
};

export default PublicacaoArtigo;
