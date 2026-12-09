import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MessageSquare, ArrowUp } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { ScrollToTop } from './components/common/ScrollToTop';
import RegistrationModal, { ModalTab } from './components/forms/RegistrationModal';
import { captureAttribution } from './utils/attribution';
import { trackPageView } from './config/analytics';

import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import ExhibitorPage from './pages/ExhibitorPage';
import VisitorPage from './pages/VisitorPage';
import CollaboratePage from './pages/CollaboratePage';
import MediaPage from './pages/MediaPage';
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
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    captureAttribution();
    trackPageView(location.pathname, document.title);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleOpenModal = (tab: ModalTab, prefill?: ModalPrefill) => {
    setModalTab(tab);
    setModalPrefill(prefill);
    setModalOpen(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 relative overflow-x-hidden">
      <ScrollToTop />
      <Navbar onOpenModal={(tab) => handleOpenModal(tab)} />

      <main className="flex-grow min-w-0 w-full">
        <Routes>
          <Route path="/" element={<HomePage onOpenModal={handleOpenModal} />} />
          <Route path="/about-us" element={<AboutUsPage onOpenModal={handleOpenModal} />} />
          <Route path="/for-exhibitors" element={<ExhibitorPage onOpenModal={handleOpenModal} />} />
          <Route path="/for-visitors" element={<VisitorPage onOpenModal={handleOpenModal} />} />
          <Route path="/collaborate" element={<CollaboratePage onOpenModal={handleOpenModal} />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogDetailPage onOpenModal={handleOpenModal} />} />

          {/* Clean Aliases & Legacy Redirects */}
          <Route path="/exhibitors" element={<Navigate to="/for-exhibitors" replace />} />
          <Route path="/visitors" element={<Navigate to="/for-visitors" replace />} />
          <Route path="/founders-story" element={<Navigate to="/about-us#founders-story" replace />} />
          <Route path="/sponsorships" element={<Navigate to="/collaborate" replace />} />
          <Route path="/sponsorhips" element={<Navigate to="/collaborate" replace />} />
          <Route path="/gallery" element={<Navigate to="/media" replace />} />
          <Route path="/media-coverage" element={<Navigate to="/media" replace />} />
          <Route path="/msme-reimbursement" element={<Navigate to="/for-exhibitors" replace />} />

          {/* Footer Legal, Contact & Marketing Utilities */}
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

      {/* Quiet Floating Secretariat Utility */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        {showScrollTop && (
          <button
            type="button"
            onClick={scrollToTop}
            className="w-10 h-10 bg-white border border-slate-300 rounded-sm text-pharma-navy hover:border-pharma-navy transition-colors flex items-center justify-center shadow-sm"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => handleOpenModal('contact')}
          className="h-10 px-4 bg-pharma-navy hover:bg-pharma-deep text-white text-xs font-semibold rounded-sm shadow-md border border-white/15 flex items-center gap-2 transition-colors"
          aria-label="Ask Secretariat"
        >
          <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Secretariat</span>
        </button>
      </div>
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
