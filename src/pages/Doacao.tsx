import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { DONATION_URL } from "@/lib/seo/constants";
import qrcode from "@/assets/pix-qrcode.webp";

const Doacao = () => {
  const { t, language } = useLanguage();
  const title =
    language === "en"
      ? "Donate to The Walking Worm | Nauiter Master"
      : "Doe para O Verme Passeia | Nauiter Master";

  return (
    <>
      <SEO title={title} description={t("donation.title")} path="/doacao" />
      <main id="main-content" className="min-h-screen bg-background pt-28 md:pt-32" role="main">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl pb-24">
          <Breadcrumb items={[{ label: t("donation.page.crumb") }]} />

          <div className="font-mono text-xs text-accent tracking-widest uppercase mb-10 text-center md:text-left">
            {t("donation.label")}
          </div>

          <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
            <div className="md:w-3/5 space-y-6 text-center md:text-left">
              <h1 className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.15em] uppercase text-foreground">
                {t("donation.title")}
              </h1>
              <div className="w-16 h-px bg-accent mx-auto md:mx-0" />
              <p className="font-mono text-sm sm:text-base text-muted-foreground">{t("donation.subtitle")}</p>
              <p className="font-mono text-sm text-muted-foreground/90 leading-relaxed">{t("donation.page.note")}</p>
              <a
                href={DONATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-sans text-xs sm:text-sm tracking-widest uppercase text-accent hover:text-foreground border border-accent/60 px-6 py-3 hover:border-accent transition-colors duration-300"
              >
                {t("donation.link")}
              </a>
            </div>

            <div className="md:w-2/5 flex flex-col items-center gap-3">
              <div className="border border-border/40 bg-card p-5 rounded">
                <img src={qrcode} alt={t("donation.qrAlt")} width={224} height={224} className="w-56 h-56" decoding="async" />
              </div>
              <span className="font-mono text-xs text-muted-foreground tracking-wider">{t("donation.qrLabel")}</span>
            </div>
          </div>

          <div className="mt-16">
            <Button asChild variant="outline">
              <Link to="/">
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                {language === "en" ? "Back to home" : "Voltar ao início"}
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <FooterNauiterMaster />
    </>
  );
};

export default Doacao;
