import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/navbar';
import { Footer } from './components/footer';
import { Landing } from './pages/landing';
import { Docs } from './pages/docs';
import { ApiReference } from './pages/api-reference';
import { Sdk } from './pages/sdk';
import { Cli } from './pages/cli';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/api-reference" element={<ApiReference />} />
          <Route path="/sdk" element={<Sdk />} />
          <Route path="/cli" element={<Cli />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
};
