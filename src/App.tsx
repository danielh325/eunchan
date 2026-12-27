import { lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { LiteProvider } from "./components/signal/lite";
import SiteLayout from "./components/signal/SiteLayout";
const Cv = lazy(() => import("./pages/Cv"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ContentPage = lazy(() => import("./pages/ContentPage"));
const ProjectPage = lazy(() => import("./pages/ProjectPage"));

export const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

export const AppRoutes = () => (
  <Routes>
    <Route element={<SiteLayout />}>
      <Route path="/" element={<Index />} />
      <Route path="/work" element={<ContentPage pageId="work" />} />
      <Route path="/research" element={<ContentPage pageId="research" />} />
      <Route path="/projects" element={<ContentPage pageId="projects" />} />
      <Route path="/projects/:id" element={<ProjectPage />} />
      <Route path="/awards" element={<ContentPage pageId="awards" />} />
      <Route path="/gallery" element={<ContentPage pageId="gallery" />} />
      <Route path="/cv" element={<Cv />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

const App = () => (
  <LiteProvider>
    <BrowserRouter basename={basename}><AppRoutes /></BrowserRouter>
  </LiteProvider>
);

export default App;
