import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { videos } from "@/data/videos";
import VideoCard from "@/components/videos/VideoCard";

const VideosHomeCallout = () => {
  const { language } = useLanguage();
  const en = language === "en";
  const featured = videos.filter((v) => v.featured);

  return (
    <div className="py-20 md:py-28 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl space-y-10">
        <div className="space-y-4">
          <div className="w-16 h-px bg-accent" />
          <span className="font-mono text-xs tracking-[0.25em] uppercase text-accent">
            {en ? "[ Video records ]" : "[ Registros em vídeo ]"}
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-bold tracking-[0.15em] uppercase text-foreground">
            {en ? "The Worm on camera" : "O Verme em vídeo"}
          </h2>
          <p className="font-mono text-base text-foreground/75 max-w-2xl">
            {en
              ? "What the text says, the camera confirms. Selected records from the channel."
              : "O que o texto diz, a câmera confirma. Registros escolhidos do canal."}
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((v) => (
            <VideoCard key={v.youtubeId} video={v} />
          ))}
        </div>
        <Button asChild variant="outline" className="font-mono text-xs tracking-[0.2em] uppercase border-accent/60 text-accent hover:bg-accent hover:text-accent-foreground">
          <Link to="/videos">
            {en ? "See all videos" : "Ver todos os vídeos"}
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default VideosHomeCallout;
