import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import { useLanguage } from "@/contexts/LanguageContext";

const LEGAL_PUBLISHED_TIME = "2025-01-01T00:00:00+00:00";

interface LegalPageLayoutProps {
  title: { pt: string; en: string };
  description: { pt: string; en: string };
  path: string;
  heading: string;
  lastUpdated: string;
  children: ReactNode;
}

// Casco comum das páginas legais (Termos, Privacidade, Cookies):
// SEO, breadcrumb, botão de voltar, título e nota de última atualização.
const LegalPageLayout = ({
  title,
  description,
  path,
  heading,
  lastUpdated,
  children,
}: LegalPageLayoutProps) => {
  const { language } = useLanguage();

  return (
    <>
      <SEO
        title={title[language]}
        description={description[language]}
        path={path}
        type="article"
        publishedTime={LEGAL_PUBLISHED_TIME}
        modifiedTime={LEGAL_PUBLISHED_TIME}
      />
      <div className="min-h-screen bg-background text-foreground">
        <div className="container mx-auto px-4 pt-28 md:pt-32 pb-16 max-w-4xl">
          <Breadcrumb items={[{ label: heading }]} />

          <Link to="/">
            <Button
              variant="ghost"
              className="mb-6 border-2 border-foreground/20 hover:border-foreground/40 hover:bg-secondary"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar para Home
            </Button>
          </Link>
          <h1 className="type-h1-long uppercase mb-8">{heading}</h1>

          <section className="space-y-6 text-foreground/80">{children}</section>

          <div className="mt-12 pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Última atualização: {lastUpdated}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LegalPageLayout;
