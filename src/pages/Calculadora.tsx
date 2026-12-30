import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import CalculadoraPerda from "@/components/CalculadoraPerda";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const Calculadora = () => {
  const { language } = useLanguage();
  const en = language === "en";

  return (
    <>
      <SEO
        title={en ? "Money Loss Calculator | The Walking Worm" : "Calculadora de Perda do Dinheiro | O Verme Passeia"}
        description={
          en
            ? "Find out, with the official IPCA index, how much your money has lost in purchasing power since 1994."
            : "Descubra, com o índice oficial IPCA, quanto o seu dinheiro já perdeu de poder de compra desde 1994."
        }
        path="/calculadora"
      />
      <main id="main-content" className="min-h-screen bg-background pt-28 md:pt-32" role="main">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl pb-24">
          <Breadcrumb items={[{ label: en ? "Calculator" : "Calculadora" }]} />
          <CalculadoraPerda />
          <div className="mt-16">
            <Button asChild variant="outline">
              <Link to="/">
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                {en ? "Back to home" : "Voltar ao início"}
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <FooterNauiterMaster />
    </>
  );
};

export default Calculadora;
