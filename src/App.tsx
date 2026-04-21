/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import ServicesPage from "./pages/ServicesPage";
import PortfolioPage from "./pages/PortfolioPage";
import ContactPage from "./pages/ContactPage";
import ScrollToTop from "./components/ScrollToTop";
import PromoPopup from "./components/PromoPopup";
import LoadingScreen from "./components/LoadingScreen";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex-grow flex flex-col"
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    // Check if it's the first visit in this session
    const hasLoadedBefore = sessionStorage.getItem("initial_load_complete");
    
    if (hasLoadedBefore) {
      setInitialLoading(false);
    } else {
      const timer = setTimeout(() => {
        setInitialLoading(false);
        sessionStorage.setItem("initial_load_complete", "true");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <AnimatePresence>
        {initialLoading && <LoadingScreen key="initial-loader" />}
      </AnimatePresence>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <AnimatedRoutes />
        <Footer />
        <PromoPopup />
      </div>
    </Router>
  );
}

