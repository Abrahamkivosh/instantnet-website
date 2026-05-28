// src/App.tsx
import React, { useEffect, lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider, Helmet } from "react-helmet-async";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// CRITICAL PATH: Keep the landing page synchronous for instant LCP (SEO benefit)
import Home from "./pages/Home";

// CODE SPLITTING: Correctly lazy load non-critical interior pages
const PackagesPage = lazy(() => import("./pages/Packages"));
const AboutPage = lazy(() => import("./pages/About"));
const ContactPage = lazy(() => import("./pages/Contact"));

// Optimized, accessible Page Loader
const PageLoader: React.FC = () => (
  <div 
    className="min-h-[60vh] flex items-center justify-center" 
    role="status" 
    aria-live="polite"
    aria-label="Loading page content"
  >
    <div className="flex flex-col items-center gap-4">
      <div
        className="w-10 h-10 rounded-full border-2 animate-spin"
        style={{
          borderColor: '#E3702D',
          borderTopColor: 'transparent'
        }}
      />
      <span className="text-xs font-mono font-bold text-zinc-400">
        Loading...
      </span>
    </div>
  </div>
);

// Robust ScrollToTop component handling both global page changes and hash anchoring
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        // Safe timeout for DOM elements rendering via Suspense
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        return () => clearTimeout(timer);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        {/* Global Fallback SEO Defaults (Overridden inside individual pages) */}
        <Helmet>
          <html lang="en" />
          <title>My Brand | Premium Services</title>
          <meta name="description" content="Welcome to My Brand. Discover our premium packages and professional services." />
          <meta property="og:type" content="website" />
          <meta name="twitter:card" content="summary_large_image" />
        </Helmet>

        <ScrollToTop />
        
        <div className="flex flex-col min-h-screen bg-light font-sans text-brand-dark antialiased selection:bg-brand-orange/30 selection:text-white">
          <Navbar />

          <main className="grow">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Served Instantly */}
                <Route path="/" element={<Home />} />
                
                {/* Chunked on-demand */}
                <Route path="/packages" element={<PackagesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                
                {/* Fallback route */}
                <Route path="*" element={<Home />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}