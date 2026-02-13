import { lazy, Suspense } from "react";
import Hero from "@/components/Hero";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import BackgroundMusic from "@/components/BackgroundMusic";
import CookieBanner from "@/components/CookieBanner";
import ScrollToTop from "@/components/ScrollToTop";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import SEO from "@/components/SEO";
import FloatingParticles from "@/components/FloatingParticles";
import AnchorNavigation from "@/components/AnchorNavigation";

// Lazy load components below the fold
const Quotes = lazy(() => import("@/components/Quotes"));
const Reflections = lazy(() => import("@/components/Reflections"));
const About = lazy(() => import("@/components/About"));
const Manifestos = lazy(() => import("@/components/Manifestos"));
const Dossies = lazy(() => import("@/components/Dossies"));
const Hidra = lazy(() => import("@/components/Hidra"));
const Ecos = lazy(() => import("@/components/Ecos"));
const NaoExisteEntrada = lazy(() => import("@/components/NaoExisteEntrada"));
const Community = lazy(() => import("@/components/Community"));
const DoeParaOVerme = lazy(() => import("@/components/DoeParaOVerme"));

const Index = () => {
  return (
    <>
      <SEO />
      {/* Skip link para acessibilidade por teclado */}
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo
      </a>
      <FloatingParticles />
      <AnchorNavigation />
      <main id="main-content" className="min-h-screen relative" role="main" tabIndex={-1}>
        <BackgroundMusic />
        <section id="hero" aria-label="Início">
          <Hero />
        </section>
        <Suspense fallback={<LoadingSkeleton />}>
          <section id="quotes" aria-label="Citações">
            <Quotes />
          </section>
          <section id="reflections" aria-label="Reflexões">
            <Reflections />
          </section>
          <section id="about" aria-label="Sobre o projeto">
            <About />
          </section>
          <section id="manifestos" aria-label="Os 10 Mandamentos">
            <Manifestos />
          </section>
          <section id="dossies" aria-label="Dossiês">
            <Dossies />
          </section>
          <section id="hidra" aria-label="A Hidra de Verme">
            <Hidra />
          </section>
          <section id="ecos" aria-label="Ecos">
            <Ecos />
          </section>
          <section id="nao-existe-entrada" aria-label="Não Existe Entrada">
            <NaoExisteEntrada />
          </section>
          <section id="community" aria-label="Comunidade">
            <Community />
          </section>
          <section id="doe" aria-label="Doe para o Verme">
            <DoeParaOVerme />
          </section>
        </Suspense>
        <FooterNauiterMaster />
        <CookieBanner />
        <ScrollToTop />
      </main>
    </>
  );
};

export default Index;
