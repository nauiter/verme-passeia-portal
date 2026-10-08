import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import Community from "@/components/Community";
import { useLanguage } from "@/contexts/LanguageContext";

const Comunidade = () => {
  const { language } = useLanguage();
  const en = language === "en";

  return (
    <>
      <SEO
        title={en ? "Community | The Walking Worm by Nauiter Master" : "Comunidade | O Verme Passeia, de Nauiter Master"}
        description={en
          ? "Official channels of The Walking Worm, by Nauiter Master: newsletter, YouTube, Instagram, TikTok, Reddit and more."
          : "Canais oficiais de O Verme Passeia, de Nauiter Master: newsletter, YouTube, Instagram, TikTok, Reddit e mais."}
        path="/comunidade"
        image="/og/comunidade.jpg"
      />
      <main id="main-content" className="min-h-screen bg-background text-foreground pt-28 md:pt-32">
        <div className="container mx-auto px-4 max-w-4xl">
          <Breadcrumb items={[{ label: en ? "Community" : "Comunidade" }]} />
          <h1 className="sr-only">{en ? "Community of The Walking Worm" : "Comunidade de O Verme Passeia"}</h1>
        </div>
        <Community />
      </main>
      <FooterNauiterMaster />
    </>
  );
};

export default Comunidade;
