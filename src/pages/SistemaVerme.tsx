import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import SVHero from "@/components/sistema-verme/SVHero";
import SVProva from "@/components/sistema-verme/SVProva";
import SVDestravar from "@/components/sistema-verme/SVDestravar";
import SVMetodologia from "@/components/sistema-verme/SVMetodologia";
import SVBonus from "@/components/sistema-verme/SVBonus";
import SVProvaSocial from "@/components/sistema-verme/SVProvaSocial";
import SVOferta from "@/components/sistema-verme/SVOferta";
import SVGarantias from "@/components/sistema-verme/SVGarantias";

const SistemaVerme = () => {
  return (
    <>
      <SEO
        title="Sistema Verme — Framework de Produção para Criadores Solo | Nauiter Master"
        description="Framework de thumbnail, roteiro em 3 atos, metadados e pipeline de produção testado em canal real, sem equipe, sem terceirização."
        path="/sistema-verme"
      />
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <SVHero />

        <div className="container mx-auto px-4 sm:px-6 pt-8">
          <Breadcrumb items={[{ label: "Sistema Verme" }]} />
        </div>

        <SVProva />
        <SVDestravar />
        <SVMetodologia />
        <SVBonus />
        <SVProvaSocial />
        <SVOferta />
        <SVGarantias />

        <FooterNauiterMaster />
      </div>
    </>
  );
};

export default SistemaVerme;
