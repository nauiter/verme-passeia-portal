import brutalistRoad from "@/assets/brutalist-road.webp";
import brutalistRoadSm from "@/assets/brutalist-road-800w.webp";

const SVHero = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6"
      aria-label="Sistema Verme: chamada principal"
    >
      <div className="absolute inset-0">
        <img
          src={brutalistRoad}
          srcSet={`${brutalistRoadSm} 800w, ${brutalistRoad} 1408w`}
          sizes="100vw"
          width="1408"
          height="736"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
          loading="eager"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto w-full py-16 sm:py-20">
        <span className="font-mono text-xs sm:text-sm text-accent tracking-widest uppercase block mb-8">
          Não é mais um curso de YouTube
        </span>

        <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.05em] text-foreground leading-tight mb-8">
          Sistema completo de produção de conteúdo para criadores solo
        </h1>

        <p className="font-mono text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12">
          Framework de thumbnail, roteiro em 3 atos, metadados e pipeline de
          produção testado em canal real, sem equipe, sem terceirização.
        </p>

        <button
          disabled
          className="inline-block font-sans text-sm sm:text-base tracking-widest uppercase text-muted-foreground/60 border border-muted-foreground/30 px-8 py-4 cursor-not-allowed"
        >
          Vendas pausadas
        </button>
      </div>
    </section>
  );
};

export default SVHero;
