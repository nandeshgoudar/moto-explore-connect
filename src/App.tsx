
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import MaeHongSonLoop from "./pages/MaeHongSonLoop";
import GoldenTriangle from "./pages/GoldenTriangle";
import HaGiangLoop from "./pages/HaGiangLoop";
import Sapa from "./pages/Sapa";
import Kazakhstan from "./pages/Kazakhstan";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/mae-hong-son-loop" element={<MaeHongSonLoop />} />
          <Route path="/golden-triangle" element={<GoldenTriangle />} />
          <Route path="/ha-giang-loop" element={<HaGiangLoop />} />
          <Route path="/sapa" element={<Sapa />} />
          <Route path="/kazakhstan" element={<Kazakhstan />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
