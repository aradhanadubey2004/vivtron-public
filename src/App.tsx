import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';

// Public Landing & EV Pages
import { LandingPage } from './pages/LandingPage';
import { EVHome } from './pages/ev/EVHome';
import { EVAbout } from './pages/ev/EVAbout';
import { EVProducts } from './pages/ev/EVProducts';
import { EVSolutions } from './pages/ev/EVSolutions';
import { EVServices } from './pages/ev/EVServices';
import { EVContact } from './pages/ev/EVContact';
import { EVGallery } from './pages/ev/EVGallery';

// Public EVCS Pages
import { EVCSHome } from './pages/evcs/EVCSHome';
import { EVCSAbout } from './pages/evcs/EVCSAbout';
import { EVCSSolutions } from './pages/evcs/EVCSSolutions';
import { EVCSProducts } from './pages/evcs/EVCSProducts';
import { EVCSServices } from './pages/evcs/EVCSServices';
import { EVCSContact } from './pages/evcs/EVCSContact';
import { EVCSGallery } from './pages/evcs/EVCSGallery';

import AOS from 'aos';

export function App() {
  React.useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: false,
      offset: 60,
    });
  }, []);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Main Public Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* EV Section */}
          <Route path="/ev" element={<EVHome />} />
          <Route path="/ev/about" element={<EVAbout />} />
          <Route path="/ev/products" element={<EVProducts />} />
          <Route path="/ev/solutions" element={<EVSolutions />} />
          <Route path="/ev/services" element={<EVServices />} />
          <Route path="/ev/gallery" element={<EVGallery />} />
          <Route path="/ev/contact" element={<EVContact />} />
          <Route path="/gallery" element={<EVGallery />} />

          {/* EVCS Public Section */}
          <Route path="/evcs" element={<EVCSHome />} />
          <Route path="/evcs/about" element={<EVCSAbout />} />
          <Route path="/evcs/solutions" element={<EVCSSolutions />} />
          <Route path="/evcs/products" element={<EVCSProducts />} />
          <Route path="/evcs/services" element={<EVCSServices />} />
          <Route path="/evcs/gallery" element={<EVCSGallery />} />
          <Route path="/evcs/contact" element={<EVCSContact />} />

          {/* Fallback to Public Landing */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
