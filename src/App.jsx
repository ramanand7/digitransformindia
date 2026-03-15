// src/App.jsx
import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import './styles/global.css';

// Lazy-loaded pages
const Home    = lazy(() => import('./pages/Home'));
const Work    = lazy(() => import('./pages/Work'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const REPO_NAME = 'digitransformindia';

// Full-screen spinner shown while chunks load
const PageLoader = () => (
  <div style={{
    position: 'fixed', inset: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: '#0f2a5e', zIndex: 9999,
  }}>
    <div style={{
      width: 44, height: 44,
      border: '3px solid rgba(255,255,255,0.15)',
      borderTopColor: '#f5820d',
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

const AppRoutes = () => (
  <Layout>
    <Routes>
      <Route path="/"        element={<Home />} />
      <Route path="/work"    element={<Work />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*"        element={<NotFound />} />
    </Routes>
  </Layout>
);

const App = () => (
  <BrowserRouter>
    <Suspense fallback={<PageLoader />}>
      <AppRoutes />
    </Suspense>
  </BrowserRouter>
);

export default App;
