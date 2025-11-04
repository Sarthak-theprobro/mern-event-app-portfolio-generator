import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TemplateSelection from './pages/TemplateSelection';
import PortfolioForm from './pages/PortfolioForm';
import ProfessionalsList from './pages/ProfessionalsList';
import PortfolioView from './pages/PortfolioView';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProfessionalsList />} />
        <Route path="/create" element={<TemplateSelection />} />
        <Route path="/form/:template" element={<PortfolioForm />} />
        <Route path="/portfolio/:id" element={<PortfolioView />} />
      </Routes>
    </Router>
  );
}

export default App;