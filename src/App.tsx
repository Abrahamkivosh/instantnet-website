//src/App.tsx
import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async"
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Packages from "./pages/Packages";
import About from "./pages/About";
import Contact from "./pages/Contact";


// Helper component that forces viewport scroll to top on every history state transition
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as any });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <HelmetProvider>
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-light font-sans text-brand-dark antialiased selection:bg-brand-orange/30 selection:text-white">
        
        {/* Persistent Desktop/Mobile Shell Navbar */}
        <Navbar />

        {/* Principal Dynamic Route Gateway */}
        <main className="grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Graceful Wildcard Fallback redirection directly to Home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Persistent Brand Footer */}
        <Footer />
        
      </div>
    </Router>
    </HelmetProvider>
  );
}
