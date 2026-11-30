import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Index from "./pages/Index";
import { LiteProvider } from "./components/signal/lite";
import SiteLayout from "./components/signal/SiteLayout";
const Cv = lazy(() => import("./pages/Cv"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ContentPage = lazy(() => import("./pages/ContentPage"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LiteProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner theme="dark" />
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Suspense fallback={<div className="min-h-screen bg-background" aria-busy="true" />}>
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
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </LiteProvider>
  </QueryClientProvider>
);

export default App;
