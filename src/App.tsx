import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Cv from "./pages/Cv";
import NotFound from "./pages/NotFound";
import { LiteProvider } from "./components/signal/lite";
import SiteLayout from "./components/signal/SiteLayout";
import ContentPage from "./pages/ContentPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LiteProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner theme="dark" />
        <BrowserRouter>
          <Routes>
            <Route element={<SiteLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/work" element={<ContentPage pageId="work" />} />
            <Route path="/research" element={<ContentPage pageId="research" />} />
            <Route path="/projects" element={<ContentPage pageId="projects" />} />
            <Route path="/awards" element={<ContentPage pageId="awards" />} />
            <Route path="/gallery" element={<ContentPage pageId="gallery" />} />
            <Route path="/cv" element={<Cv />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LiteProvider>
  </QueryClientProvider>
);

export default App;
