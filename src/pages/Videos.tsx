import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Youtube } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import VideoCard from "@/components/videos/VideoCard";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE_BASE_URL, AUTHOR_URL } from "@/lib/seo/constants";
import { videos, videoCategories, VideoCategory, toIsoDuration, thumbUrl, YOUTUBE_CHANNEL_URL } from "@/data/videos";

type Filter = "todos" | VideoCategory;

const Videos = () => {
  const { language } = useLanguage();
  const en = language === "en";
  const [filter, setFilter] = useState<Filter>("todos");
  const list = filter === "todos" ? videos : videos.filter((v) => v.category === filter);

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: en ? "Videos of The Walking Worm" : "Vídeos de O Verme Passeia",
    url: `${SITE_BASE_URL}/videos`,
    itemListElement: videos.map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "VideoObject",
        name: v.title,
        description: v.hook.pt,
        thumbnailUrl: thumbUrl(v.youtubeId),
        duration: toIsoDuration(v.duration),
        embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
        contentUrl: `https://www.youtube.com/watch?v=${v.youtubeId}`,
        inLanguage: "pt-BR",
        author: { "@type": "Person", name: "Nauiter Master", url: AUTHOR_URL },
      },
    })),
  };

  const filters: Filter[] = ["todos", "sociedade", "dossie", "ensaio", "caderno"];

  return (
    <>
      <SEO
        title={en ? "Videos | The Walking Worm by Nauiter Master" : "Vídeos | O Verme Passeia, de Nauiter Master"}
        description={en
          ? "Video records of The Walking Worm, by Nauiter Master: essays, dossiers and notebooks on society, work and the routine that eats people."
          : "Registros em vídeo de O Verme Passeia, de Nauiter Master: ensaios, dossiês e cadernos sobre sociedade, trabalho e a rotina que consome gente."}
        path="/videos"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <main id="main-content" className="min-h-screen bg-background text-foreground pt-28 md:pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-6xl space-y-10">
          <Breadcrumb items={[{ label: en ? "Videos" : "Vídeos" }]} />
          <header className="space-y-4">
            <div className="w-16 h-px bg-accent" />
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-accent">
              {en ? "[ Video records ]" : "[ Registros em vídeo ]"}
            </span>
            <h1 className="font-sans text-4xl md:text-6xl font-bold tracking-[0.15em] uppercase">
              {en ? "Videos" : "Vídeos"}
            </h1>
            <p className="font-mono text-base md:text-lg text-foreground/75 max-w-2xl">
              {en
                ? "Essays, dossiers and notebooks by Nauiter Master. Click to watch here, without leaving the page."
                : "Ensaios, dossiês e cadernos de Nauiter Master. Clique para assistir aqui mesmo, sem sair da página."}
            </p>
          </header>

          <div className="flex flex-wrap gap-2" role="group" aria-label={en ? "Filter by category" : "Filtrar por categoria"}>
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`border px-4 py-2 font-mono text-xs tracking-[0.2em] uppercase transition-colors ${
                  filter === f ? "border-accent bg-accent text-accent-foreground" : "border-border/50 text-foreground/70 hover:border-accent/60 hover:text-accent"
                }`}
              >
                {f === "todos" ? (en ? "All" : "Todos") : videoCategories[f][language]}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((v) => (
              <VideoCard key={v.youtubeId} video={v} />
            ))}
          </div>

          <Button asChild variant="outline" className="font-mono text-xs tracking-[0.2em] uppercase border-accent/60 text-accent hover:bg-accent hover:text-accent-foreground">
            <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
              <Youtube className="w-4 h-4" aria-hidden="true" />
              {en ? "Channel on YouTube" : "Canal no YouTube"}
            </a>
          </Button>
        </div>
      </main>
      <FooterNauiterMaster />
    </>
  );
};

export default Videos;
