import { lazy, Suspense } from "react";
import Hero from "@/components/Hero";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import CookieBanner from "@/components/CookieBanner";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import SEO from "@/components/SEO";
import FloatingParticles from "@/components/FloatingParticles";
import { useLanguage } from "@/contexts/LanguageContext";

// Lazy load components below the fold
const Quotes = lazy(() => import("@/components/Quotes"));
const Reflections = lazy(() => import("@/components/Reflections"));
const About = lazy(() => import("@/components/About"));
const Manifestos = lazy(() => import("@/components/Manifestos"));
const Dossies = lazy(() => import("@/components/Dossies"));
const SegundoTurnoHomeCallout = lazy(() => import("@/components/SegundoTurnoHomeCallout"));
const ONomeHomeCallout = lazy(() => import("@/components/ONomeHomeCallout"));
const PorqueHomeCallout = lazy(() => import("@/components/PorqueHomeCallout"));
const VideosHomeCallout = lazy(() => import("@/components/VideosHomeCallout"));
const Hidra = lazy(() => import("@/components/Hidra"));
const Ecos = lazy(() => import("@/components/Ecos"));
const NaoExisteEntrada = lazy(() => import("@/components/NaoExisteEntrada"));
const Community = lazy(() => import("@/components/Community"));
const SistemaVermeChamada = lazy(() => import("@/components/SistemaVermeChamada"));
const DoeParaOVerme = lazy(() => import("@/components/DoeParaOVerme"));

const Index = () => {
  const { t } = useLanguage();
  
  return (
    <>
      <SEO image="/og/home.jpg" />
      <a href="#main-content" className="skip-link">
        {t("skip")}
      </a>
      <FloatingParticles />
      <main id="main-content" className="min-h-screen relative" role="main" tabIndex={-1}>
        <section id="hero" aria-label={t("section.hero")}>
          <Hero />
        </section>
        <Suspense fallback={<LoadingSkeleton />}>
          <section id="o-nome" aria-label="O nome">
            <ONomeHomeCallout />
          </section>
          <section id="quotes" aria-label={t("section.quotes")}>
            <Quotes />
          </section>
          <section id="reflections" aria-label={t("section.reflections")}>
            <Reflections />
          </section>
          <section id="about" aria-label={t("section.about")}>
            <About />
          </section>
          <section id="manifestos" aria-label={t("section.manifestos")}>
            <Manifestos />
          </section>
          <section id="dossies" aria-label={t("section.dossies")}>
            <Dossies />
          </section>
          <section id="segundo-turno-2026" aria-label="Segundo Turno 2026">
            <SegundoTurnoHomeCallout />
          </section>
          <section id="por-que" aria-label={t("section.porque")}>
            <PorqueHomeCallout />
          </section>
          <section id="videos" aria-label="Vídeos">
            <VideosHomeCallout />
          </section>
          <section id="hidra" aria-label={t("section.hidra")}>
            <Hidra />
          </section>
          <section id="ecos" aria-label={t("section.ecos")}>
            <Ecos />
          </section>
          <section id="nao-existe-entrada" aria-label={t("section.entrada")}>
            <NaoExisteEntrada />
          </section>
          <section id="community" aria-label={t("section.community")}>
            <Community />
          </section>
          <section id="sistema-verme" aria-label="Sistema Verme">
            <SistemaVermeChamada />
          </section>
          <section id="doe" aria-label={t("section.donation")}>
            <DoeParaOVerme />
          </section>
        </Suspense>
        <FooterNauiterMaster />
        <CookieBanner />
      </main>
    </>
  );
};

export default Index;
