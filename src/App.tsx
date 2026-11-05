import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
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
import PorQue from "./pages/PorQue";
import ONome from "./pages/ONome";
import Doacao from "./pages/Doacao";
import Autor from "./pages/Autor";
import Comunidade from "./pages/Comunidade";
import Videos from "./pages/Videos";
import NotFound from "./pages/NotFound";
import RouteScrollReset from "./components/shared/RouteScrollReset";
import TopNavigation from "./components/TopNavigation";
import BackgroundMusic from "./components/BackgroundMusic";
import ScrollToTop from "./components/ScrollToTop";
import LoadingSkeleton from "./components/LoadingSkeleton";

const SegundoTurno2026 = lazy(() => import("./pages/SegundoTurno2026"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <LanguageProvider>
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
            <Route path="/por-que" element={<PorQue />} />
            <Route path="/o-nome" element={<ONome />} />
            <Route path="/segundo-turno-2026" element={<Suspense fallback={<LoadingSkeleton />}><SegundoTurno2026 /></Suspense>} />
            <Route path="/doacao" element={<Doacao />} />
            <Route path="/autor" element={<Autor />} />
            <Route path="/comunidade" element={<Comunidade />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/doe" element={<Navigate to="/doacao" replace />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <ScrollToTop />
        </BrowserRouter>
      </LanguageProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
