import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { LocaleProvider } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WaveTransitionProvider } from "@/components/wave-transition";
import { ScrollFlowSection } from "@/components/water-flow";
import HomePage from "@/pages/home";
import AboutPage from "@/pages/about";
import ActivitiesPage from "@/pages/activities";
import DocumentsPage from "@/pages/documents";
import ContactPage from "@/pages/contact";
import NotFoundPage from "@/pages/not-found";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <LocaleProvider>
      <WaveTransitionProvider>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/documents" element={<DocumentsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <ScrollFlowSection />
          <SiteFooter />
        </div>
      </WaveTransitionProvider>
    </LocaleProvider>
  );
}
