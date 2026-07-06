import brutalistRoad from "@/assets/brutalist-road.webp";
import { SISTEMA_VERME_CHECKOUT_URL } from "@/data/sistemaVerme";

const SVHero = () => {
  return (
    <section
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 pt-14 md:pt-16"
      aria-label="Sistema Verme — chamada principal"
    >
      <div className="absolute inset-0">
        <img
          src={brutalistRoad}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
          loading="eager"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto w-full py-16 sm:py-20">
        <span className="font-mono text-xs sm:text-sm text-accent tracking-[0.3em] uppercase block mb-8">
          Não é mais um curso de YouTube
        </span>

        <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.05em] uppercase text-foreground leading-tight mb-8">
          Sistema completo de produção de conteúdo para criadores solo
        </h1>

        <p className="font-mono text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12">
          Framework de thumbnail, roteiro em 3 atos, metadados e pipeline de
          produção testado em canal real, sem equipe, sem terceirização.
        </p>

        <a
          href={SISTEMA_VERME_CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-sans text-sm sm:text-base tracking-widest uppercase text-accent hover:text-foreground border border-accent/60 hover:border-accent px-8 py-4 transition-colors duration-300"
        >
          Quero o sistema →
        </a>
      </div>
    </section>
  );
};

export default SVHero;
