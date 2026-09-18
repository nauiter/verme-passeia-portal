import { useRef } from "react";
import metroStation from "@/assets/metro-station.webp";
import metroStationSm from "@/assets/metro-station-800w.webp";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import LazyBackgroundImage from "@/components/shared/LazyBackgroundImage";
import { useLanguage } from "@/contexts/LanguageContext";

const NaoExisteEntrada = () => {
  const { t, language } = useLanguage();
  const dataSource = language === "en" ? "The Walking Worm" : "O Verme Passeia";
  const paragrafos = [t("entrada.p0"), t("entrada.p1"), t("entrada.p2"), t("entrada.p3")];
  const pilares = Array.from({ length: 5 }, (_, i) => ({
    titulo: t(`entrada.pilar${i}.title`),
    texto: t(`entrada.pilar${i}.text`),
  }));

  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.1 });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-card py-20 md:py-32 px-4 sm:px-6 before:absolute before:top-0 before:left-0 before:right-0 before:h-32 before:bg-gradient-to-b before:from-background before:to-transparent before:z-10 before:pointer-events-none after:absolute after:bottom-0 after:left-0 after:right-0 after:h-32 after:bg-gradient-to-t after:from-background after:to-transparent after:z-10 after:pointer-events-none"
      aria-label={t("entrada.aria")}
    >
      <LazyBackgroundImage
        src={metroStation}
        mobileSrc={metroStationSm}
        className="absolute inset-0 bg-cover bg-center opacity-20"
        alt={t("entrada.imgAlt")}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-card/40" />
      </LazyBackgroundImage>

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        <div
          className={`space-y-8 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-accent tracking-[0.15em] uppercase text-center">
            {t("entrada.title")}
          </h2>
          <div className="w-16 h-px bg-accent mx-auto" />
          <blockquote
            className="font-mono text-lg md:text-xl italic text-white/90 text-center leading-relaxed"
            data-source={dataSource}
            data-author="Nauiter Master"
          >
            {t("entrada.quote")}
          </blockquote>

          <div className="space-y-6 mt-8">
            {paragrafos.map((p, i) => (
              <p
                key={i}
                className={`font-mono text-sm md:text-base text-white/80 leading-relaxed transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${300 + i * 200}ms` }}
                data-source={dataSource}
                data-author="Nauiter Master"
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        <div
          className={`my-16 flex justify-center transition-all duration-1000 delay-1000 ${
            isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
          }`}
        >
          <div className="w-24 h-px bg-accent" />
        </div>

        <div
          className={`transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h3 className="font-mono text-lg md:text-2xl text-accent tracking-widest uppercase text-center mb-12">
            {t("entrada.pilares.title")}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pilares.map((pilar, i) => (
              <div
                key={i}
                className={`relative bg-card/30 backdrop-blur-sm border border-border/30 p-6 transition-all duration-700 hover:border-accent/40 ${
                  i === 4 ? "md:col-span-2 md:max-w-md md:mx-auto" : ""
                } ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${800 + i * 150}ms` }}
                data-source={dataSource}
                data-author="Nauiter Master"
              >
                <span className="font-mono text-4xl text-accent/20 absolute top-4 right-4">
                  0{i + 1}
                </span>
                <h4 className="font-mono text-xs md:text-sm text-accent uppercase tracking-widest mb-4">
                  {pilar.titulo}
                </h4>
                <p className="font-mono text-sm text-white/70 leading-relaxed">
                  {pilar.texto}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NaoExisteEntrada;
