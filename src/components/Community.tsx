import { useRef } from "react";
import { Youtube, Twitter, Linkedin, ExternalLink, Instagram, Facebook } from "lucide-react";
import brutalistRoad from "@/assets/brutalist-road.webp";
import brutalistRoadSm from "@/assets/brutalist-road-800w.webp";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import LazyBackgroundImage from "@/components/shared/LazyBackgroundImage";
import { useLanguage } from "@/contexts/LanguageContext";
import { AUTHOR_LINKEDIN_URL } from "@/lib/seo/constants";
import ContactForm from "@/components/ContactForm";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4c.667.667 2 2 4 2" />
  </svg>
);

const RedditIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
  </svg>
);

const Community = () => {
  const { t } = useLanguage();
  
  const socialLinks = [
    { name: "YouTube", icon: Youtube, url: "https://youtube.com/@overmepasseia", label: "@overmepasseia" },
    { name: "X / Twitter", icon: Twitter, url: "https://x.com/overmepasseia", label: "@overmepasseia" },
    { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/overmepasseia", label: "@overmepasseia" },
    { name: "TikTok", icon: TikTokIcon, url: "https://www.tiktok.com/@overmepasseia", label: "@overmepasseia" },
    { name: "Facebook", icon: Facebook, url: "https://www.facebook.com/profile.php?id=61581838834536", label: "O Verme Passeia" },
    { name: "LinkedIn Newsletter", icon: Linkedin, url: "https://www.linkedin.com/newsletters/o-verme-passeia-7322594054557388801", label: t("community.newsletter") },
    { name: "Nauiter Master", icon: Linkedin, url: AUTHOR_LINKEDIN_URL, label: t("community.authorProfile") },
    { name: "Reddit", icon: RedditIcon, url: "https://www.reddit.com/user/Particular-Tension90", label: t("community.reddit") },
  ];

  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });
  const contentVisible = useScrollAnimation(contentRef, { threshold: 0.3 });

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen flex items-center py-20 md:py-32 px-4 sm:px-6 overflow-hidden bg-card before:absolute before:top-0 before:left-0 before:right-0 before:h-32 before:bg-gradient-to-b before:from-card/50 before:to-transparent before:z-10 before:pointer-events-none"
      style={{ perspective: '1000px' }}
      aria-label={t("community.aria")}
    >
      <LazyBackgroundImage
        src={brutalistRoad}
        mobileSrc={brutalistRoadSm}
        className="absolute inset-0 bg-cover bg-center opacity-25"
        alt="Estrada solitária em paisagem brutalista"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/90 to-card/40"></div>
      </LazyBackgroundImage>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div 
          ref={contentRef}
          className={`max-w-5xl mx-auto text-center space-y-10 transition-all duration-1000 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div>
            <h2 className={`font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.15em] uppercase text-foreground mb-6 sm:mb-8 px-4 transition-all duration-700 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              {t("community.title")}
            </h2>
            <div className={`w-20 sm:w-24 h-px bg-accent mx-auto transition-all duration-700 delay-200 ${contentVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
          </div>
          
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-400 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            {socialLinks.map((link, idx) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-6 sm:p-8 border border-border hover:border-accent transition-all duration-500 bg-background/40 hover:bg-background/80 backdrop-blur-sm hover:shadow-2xl hover:shadow-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  style={{
                    transitionDelay: contentVisible ? `${400 + idx * 100}ms` : '0ms',
                    transformStyle: 'preserve-3d',
                  }}
                  onMouseMove={(e) => {
                    if (window.innerWidth < 768) return;
                    const card = e.currentTarget;
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = (y - centerY) / 10;
                    const rotateY = (centerX - x) / 10;
                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
                  }}
                  onMouseLeave={(e) => {
                    const card = e.currentTarget;
                    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
                  }}
                >
                  <div className="flex flex-col items-center gap-3 sm:gap-4 relative" style={{ transform: 'translateZ(20px)' }}>
                    <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-white/60 group-hover:text-accent transition-all duration-300 group-hover:scale-110" />
                    <div className="text-center">
                      <p className="font-sans text-xs sm:text-sm font-bold tracking-wider uppercase text-foreground mb-1 transition-all duration-300 group-hover:text-accent">
                        {link.name}
                      </p>
                      <p className="font-mono text-xs text-white/70 group-hover:text-foreground transition-colors duration-300">
                        {link.label}
                      </p>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-px bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                </a>
              );
            })}
          </div>
          
          <div className={`space-y-6 border border-border p-6 sm:p-8 bg-background/40 backdrop-blur-sm transition-all duration-700 delay-1000 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <p className="font-mono text-sm sm:text-base md:text-lg italic text-foreground">
              {t("community.quote")}
            </p>
            <a
              href="https://forms.gle/W5eLQxFcyWpE4HQ1A"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border hover:border-accent bg-background/40 hover:bg-background/80 text-foreground hover:text-accent font-sans text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
            >
              <ExternalLink className="h-4 w-4" />
              {t("community.cta")}
            </a>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Community;
