import { useState } from "react";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { VideoRegistro, videoCategories, thumbUrl } from "@/data/videos";

const VideoCard = ({ video }: { video: VideoRegistro }) => {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const en = language === "en";

  return (
    <>
      <article className="group flex flex-col border border-border/40 bg-card/30 hover:border-accent/50 transition-colors">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative block aspect-video overflow-hidden bg-background focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={`${en ? "Play video" : "Assistir vídeo"}: ${video.title}`}
        >
          <img
            src={thumbUrl(video.youtubeId)}
            alt=""
            loading="lazy"
            decoding="async"
            width={480}
            height={360}
            className="w-full h-full object-cover grayscale-[60%] opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition duration-500 motion-reduce:transition-none"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center border border-accent/70 bg-background/70 text-accent">
              <Play className="h-6 w-6" aria-hidden="true" />
            </span>
          </span>
          <span className="absolute bottom-2 right-2 bg-background/85 px-2 py-0.5 font-mono text-[11px] text-foreground/90">
            {video.duration}
          </span>
        </button>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-accent">
            {videoCategories[video.category][language]}
          </span>
          <h3 className="font-sans text-base font-bold leading-snug text-foreground">{video.title}</h3>
          <p className="font-mono text-sm leading-relaxed text-foreground/70">{video.hook[language]}</p>
        </div>
      </article>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl border-accent/30 bg-background p-0 overflow-hidden">
          <DialogTitle className="sr-only">{video.title}</DialogTitle>
          <DialogDescription className="sr-only">{video.hook[language]}</DialogDescription>
          {open && (
            <div className="aspect-video w-full">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default VideoCard;
