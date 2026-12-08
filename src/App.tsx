import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { ScrollToTop } from './components/common/ScrollToTop';
import RegistrationModal, { ModalTab } from './components/forms/RegistrationModal';
import { captureAttribution } from './utils/attribution';
import { trackPageView } from './config/analytics';

import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import FoundersStoryPage from './pages/FoundersStoryPage';
import ExhibitorPage from './pages/ExhibitorPage';
import VisitorPage from './pages/VisitorPage';
import SponsorshipsPage from './pages/SponsorshipsPage';
import MsmeSchemePage from './pages/MsmeSchemePage';
import MediaCoveragePage from './pages/MediaCoveragePage';
import GalleryPage from './pages/GalleryPage';
import BlogsPage from './pages/BlogsPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ContactUsPage from './pages/ContactUsPage';
import TrackedVisitPage from './pages/TrackedVisitPage';
import InviteGeneratorPage from './pages/InviteGeneratorPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';

interface ModalPrefill {
  stallSize?: string;
  stallType?: string;
  sponsorshipPackage?: string;
}

const AppShell: React.FC = () => {
  const location = useLocation();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<ModalTab>('exhibitor');
  const [modalPrefill, setModalPrefill] = useState<ModalPrefill | undefined>(undefined);

  useEffect(() => {
    captureAttribution();
    trackPageView(location.pathname, document.title);
  }, [location.pathname]);

  const handleOpenModal = (tab: ModalTab, prefill?: ModalPrefill) => {
    setModalTab(tab);
    setModalPrefill(prefill);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <ScrollToTop />
      <Navbar onOpenModal={(tab) => handleOpenModal(tab)} />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage onOpenModal={handleOpenModal} />} />
          <Route path="/about-us" element={<AboutUsPage onOpenModal={handleOpenModal} />} />
          <Route path="/founders-story" element={<FoundersStoryPage />} />
          <Route path="/for-exhibitors" element={<ExhibitorPage onOpenModal={handleOpenModal} />} />
          <Route path="/for-visitors" element={<VisitorPage onOpenModal={handleOpenModal} />} />
          <Route path="/sponsorships" element={<SponsorshipsPage onOpenModal={handleOpenModal} />} />
          <Route
            path="/msme-reimbursement"
            element={<MsmeSchemePage onOpenModal={handleOpenModal} />}
          />
          <Route path="/media-coverage" element={<MediaCoveragePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogDetailPage onOpenModal={handleOpenModal} />} />
          <Route path="/contact-us" element={<ContactUsPage />} />
          <Route path="/visit" element={<TrackedVisitPage />} />
          <Route path="/visit/:slug" element={<TrackedVisitPage />} />
          <Route path="/invitegenerator" element={<InviteGeneratorPage />} />
          <Route path="/invite-generator" element={<InviteGeneratorPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="*" element={<HomePage onOpenModal={handleOpenModal} />} />
        </Routes>
      </main>

      <Footer onOpenModal={(tab) => handleOpenModal(tab)} />

      <RegistrationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTab={modalTab}
        prefill={modalPrefill}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
};

export default App;
