import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Cookies from "./pages/Cookies";
import Caderno from "./pages/Caderno";
import CadernoFragmento from "./pages/CadernoFragmento";
import PublicacaoArtigo from "./pages/PublicacaoArtigo";
import CadernoTag from "./pages/CadernoTag";
import SistemaVerme from "./pages/SistemaVerme";
import NotFound from "./pages/NotFound";
import RouteScrollReset from "./components/shared/RouteScrollReset";
import TopNavigation from "./components/TopNavigation";
import BackgroundMusic from "./components/BackgroundMusic";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <RouteScrollReset />
            <TopNavigation />
            <BackgroundMusic />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/termos" element={<Terms />} />
              <Route path="/privacidade" element={<Privacy />} />
              <Route path="/cookies" element={<Cookies />} />
              <Route path="/caderno" element={<Caderno />} />
              <Route path="/caderno/tag/:tag" element={<CadernoTag />} />
              <Route path="/caderno/:slug" element={<CadernoFragmento />} />
              <Route path="/publicacoes/:slug" element={<PublicacaoArtigo />} />
              <Route path="/sistema-verme" element={<SistemaVerme />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
