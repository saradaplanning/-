import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { BrandStorySection } from './components/BrandStorySection';
import { KeyServicesSection } from './components/KeyServicesSection';
import { DiagnosticTool } from './components/DiagnosticTool';
import { StrengthSection } from './components/StrengthSection';
import { PortfolioSection } from './components/PortfolioSection';
import { CeoMessageSection } from './components/CeoMessageSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ServiceId } from './types';
import { MessageSquare, PhoneCall, ArrowUpRight } from 'lucide-react';

export default function App() {
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState<ServiceId | null>(null);
  const [diagnosticNote, setDiagnosticNote] = useState<string>('');

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPortfolio = () => {
    const portfolioElem = document.getElementById('portfolio');
    if (portfolioElem) {
      portfolioElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToDiagnostic = () => {
    const diagnosticElem = document.getElementById('diagnostic');
    if (diagnosticElem) {
      diagnosticElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceId: ServiceId) => {
    setSelectedServiceForInquiry(serviceId);
    scrollToContact();
  };

  const handleApplyDiagnostic = (serviceId: ServiceId, note: string) => {
    setSelectedServiceForInquiry(serviceId);
    setDiagnosticNote(note);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#0A0F0D] text-[#E0E5E2] font-sans-editorial selection:bg-[#D4FF00] selection:text-black">
      {/* Top Header Navigation */}
      <Header onOpenInquiry={scrollToContact} />

      {/* Main Sections */}
      <main>
        {/* 1. Hero Section */}
        <HeroSection
          onOpenInquiry={scrollToContact}
          onExplorePortfolio={scrollToPortfolio}
          onStartDiagnostic={scrollToDiagnostic}
        />

        {/* 2. Problem & Solution Section */}
        <ProblemSolutionSection />

        {/* 3. Brand Story Section */}
        <BrandStorySection />

        {/* 4. Key Services Section */}
        <KeyServicesSection onSelectServiceForInquiry={handleSelectService} />

        {/* Interactive Diagnostic Tool */}
        <DiagnosticTool onApplyDiagnosticToInquiry={handleApplyDiagnostic} />

        {/* 5. Strengths Section */}
        <StrengthSection />

        {/* 6. Portfolio Showcase Section */}
        <PortfolioSection />

        {/* 7. Message from CEO Section */}
        <CeoMessageSection />

        {/* FAQ Section */}
        <FaqSection />

        {/* 8. Contact & Consultation Form */}
        <ContactSection
          initialServiceId={selectedServiceForInquiry}
          initialNote={diagnosticNote}
          onClearInitialService={() => {
            setSelectedServiceForInquiry(null);
            setDiagnosticNote('');
          }}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Quick Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        <button
          onClick={scrollToContact}
          className="px-4 py-3 bg-[#D4FF00] hover:bg-[#e2ff40] text-black shadow-2xl flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95 cursor-pointer font-sans-editorial"
          aria-label="컨설팅 문의 바로가기"
        >
          <MessageSquare className="w-4 h-4 text-black" />
          <span className="hidden sm:inline">30년 마스터 1:1 상담</span>
          <span className="sm:hidden">상담 문의</span>
        </button>
      </div>
    </div>
  );
}
