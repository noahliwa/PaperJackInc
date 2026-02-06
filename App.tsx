
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Home from './pages/Home';
import Strategy from './pages/Strategy';
import Partnerships from './pages/Partnerships';
import Collaborations from './pages/Collaborations';
import Partners from './pages/Partners';
import Consultation from './pages/Consultation';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-gilroy overflow-x-hidden">
        <Navbar />
        <main className="flex-grow">
          <PageRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
};

const PageRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/strategy" element={<Strategy />} />
        <Route path="/partnerships" element={<Partnerships />} />
        <Route path="/collaborations" element={<Collaborations />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/schedule" element={<Consultation />} />
      </Routes>
    </AnimatePresence>
  );
};

export default App;
