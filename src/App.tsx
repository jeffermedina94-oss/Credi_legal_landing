import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import LegalServices from "./pages/LegalServices";
import NotFound from "./pages/NotFound";
import ObtencionPension from "./pages/ObtencionPension";
import CreditosLibreInversion from "./pages/CreditosLibreInversion";
import CompraCartera from "./pages/CompraCartera";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/libreInversion" element={<CreditosLibreInversion />} />
          <Route path="/compraCartera" element={<CompraCartera />} />
          <Route path="/juridico" element={<LegalServices />} />
          <Route path="/pension" element={<ObtencionPension />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;