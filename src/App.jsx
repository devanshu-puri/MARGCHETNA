import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import ModelsPage from './pages/ModelsPage';
import TimelinePage from './pages/TimelinePage';
import HarmanPage from './pages/HarmanPage';
import { ArchitecturePage, InnovationPage } from './pages/PlaceholderPages';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/models" element={<ModelsPage />} />
        <Route path="/timeline" element={<TimelinePage />} />
        <Route path="/architecture" element={<ArchitecturePage />} />
        <Route path="/harman" element={<HarmanPage />} />
        <Route path="/innovation" element={<InnovationPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
