/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen selection:bg-cobalt selection:text-white">
          <Navbar />
          <main>
            <Hero />
            <Services />
            <Pricing />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
          <FloatingWhatsApp />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

