import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import TripPlannerPage from './pages/TripPlannerPage';
import ChatAssistantPage from './pages/ChatAssistantPage';
import ProfilePage from './pages/ProfilePage';
import HotelBookingPage from './pages/HotelBookingPage';
import WaveBackground from './components/WaveBackground';

const App: React.FC = () => {
  const location = useLocation();

  return (
    <div className="text-white min-h-screen font-sans flex flex-col">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <WaveBackground />
      </div>
      <Header />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/plan" element={<TripPlannerPage />} />
            <Route path="/chat" element={<ChatAssistantPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/hotels" element={<HotelBookingPage />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default App;
