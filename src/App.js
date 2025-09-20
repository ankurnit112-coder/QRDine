import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ServicesPage from './pages/Services';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import AnimatedRoutes from './components/AnimatePresence';
import ErrorBoundary from './components/ErrorBoundary';
import { initializeApp } from './utils/initialize';

export default function App() {
  useEffect(() => {
    // Initialize error tracking when app starts
    initializeApp();
  }, []);

  return (
    <ErrorBoundary>
      <Layout>
        <AnimatedRoutes>
          <Routes>
            <Route path="/" element={<ErrorBoundary><Home /></ErrorBoundary>} />
            <Route path="/services" element={<ErrorBoundary><ServicesPage /></ErrorBoundary>} />
            <Route path="/pricing" element={<ErrorBoundary><Pricing /></ErrorBoundary>} />
            <Route path="/contact" element={<ErrorBoundary><Contact /></ErrorBoundary>} />
          </Routes>
        </AnimatedRoutes>
      </Layout>
    </ErrorBoundary>
  );
}
