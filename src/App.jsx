import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import QrModal from './components/QrModal';
import MobileActionBar from './components/MobileActionBar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { portfolioData } from './data/portfolioData';
import { downloadVCard } from './utils/vcard';
import { getPublicPortfolioUrl, sharePortfolio } from './utils/share';

export default function App() {
  const [qrOpen, setQrOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const notify = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? '' : current));
    }, 2800);
  }, []);

  const handleSaveContact = useCallback(() => {
    downloadVCard(portfolioData);
    notify('Contact card (.vcf) downloaded');
  }, [notify]);

  const handleShare = useCallback(async () => {
    const result = await sharePortfolio({
      title: `${portfolioData.profile.fullName} — Digital Business Card`,
      text: `${portfolioData.profile.fullName} | ${portfolioData.profile.headline}`,
      url: getPublicPortfolioUrl(portfolioData.profile.portfolioUrl),
    });

    if (result.status === 'copied') {
      notify('Portfolio URL copied to clipboard');
    } else if (result.status === 'shared') {
      notify('Shared successfully');
    }
  }, [notify]);

  return (
    <div className="relative min-h-screen bg-[#101010] text-zinc-100">
      {/* Subtle Ambient Background Lighting */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-60" />
      <div className="pointer-events-none fixed left-1/2 top-0 h-[500px] w-[820px] -translate-x-1/2 rounded-full bg-blue-600/[0.09] blur-[140px]" />

      <div className="relative z-10">
        <Navbar
          onSaveContact={handleSaveContact}
          onShare={handleShare}
          onOpenQr={() => setQrOpen(true)}
        />

        <main>
          <Hero
            onSaveContact={handleSaveContact}
            onShare={handleShare}
            onOpenQr={() => setQrOpen(true)}
            onNotify={notify}
          />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Achievements />
          <Contact
            onSaveContact={handleSaveContact}
            onShare={handleShare}
            onOpenQr={() => setQrOpen(true)}
            onNotify={notify}
          />
        </main>

        <Footer />
      </div>

      <MobileActionBar
        onSaveContact={handleSaveContact}
        onOpenQr={() => setQrOpen(true)}
        onShare={handleShare}
      />

      <QrModal
        isOpen={qrOpen}
        onClose={() => setQrOpen(false)}
        onShare={handleShare}
        onNotify={notify}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
