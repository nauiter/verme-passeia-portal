import { useState } from "react";
import { Play } from "lucide-react";
import { thumbUrl } from "@/data/videos";

const getYoutubeId = (url: string) => url.match(/(?:v=|youtu\.be\/)([\w-]{11})/)?.[1] ?? null;

const FragmentoVideo = ({ url, title, language }: { url: string; title: string; language: "pt" | "en" }) => {
  const [play, setPlay] = useState(false);
  const id = getYoutubeId(url);
  if (!id) return null;

  return (
    <div className="my-10 aspect-video w-full border border-border/40 bg-background overflow-hidden">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlay(true)}
          className="group relative block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={`${language === "en" ? "Play video" : "Assistir vídeo"}: ${title}`}
        >
          <img src={thumbUrl(id)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover grayscale-[60%] opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition duration-500 motion-reduce:transition-none" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center border border-accent/70 bg-background/70 text-accent">
              <Play className="h-7 w-7" aria-hidden="true" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
};

export default FragmentoVideo;
