import React, { useState } from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import ScrollToTop from './components/ScrollToTop.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ServiceDetailPage from './pages/ServiceDetailPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import CommunityOutreachPage from './pages/CommunityOutreachPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import BlogsPage from './pages/BlogsPage.jsx';
import BlogDetailPage from './pages/BlogDetailPage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import BookingModal from './components/BookingModal.jsx';
import FloatingWebsiteChatbot from './components/FloatingWebsiteChatbot.jsx';
import ScrollToTopButton from './components/ScrollToTopButton.jsx';

function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const handleOpenBookingModal = () => {
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header onBookingClick={handleOpenBookingModal} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onBookingClick={handleOpenBookingModal} />} />
            <Route path="/services" element={<ServicesPage onBookingClick={handleOpenBookingModal} />} />
            <Route path="/services/:slug" element={<ServiceDetailPage onBookingClick={handleOpenBookingModal} />} />
            <Route path="/about" element={<AboutPage onBookingClick={handleOpenBookingModal} />} />
            <Route path="/community-outreach" element={<CommunityOutreachPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:slug" element={<BlogDetailPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          </Routes>
        </main>
        <Footer />
        <BookingModal isOpen={isBookingModalOpen} onClose={handleCloseBookingModal} />
        <FloatingWebsiteChatbot onBookingClick={handleOpenBookingModal} />
        <ScrollToTopButton />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
