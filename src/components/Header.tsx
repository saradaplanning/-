import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, MessageSquare } from 'lucide-react';

interface HeaderProps {
  onOpenInquiry: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenInquiry }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Problem & Solution', href: '#problem-solution' },
    { name: 'Brand Story', href: '#brand-story' },
    { name: 'Services', href: '#services' },
    { name: 'Strengths', href: '#strengths' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Director', href: '#ceo-message' },
    { name: 'Diagnostic', href: '#diagnostic' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="header-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0F0D]/95 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl shadow-black/80'
          : 'bg-gradient-to-b from-[#0A0F0D]/95 to-transparent py-5 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Editorial Eyebrow */}
          <a
            href="#"
            id="brand-logo-link"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-sm bg-[#161B19] border border-[#D4FF00]/40 flex items-center justify-center text-[#D4FF00] font-serif-editorial font-bold text-lg group-hover:border-[#D4FF00] transition-colors">
              S
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif-editorial text-lg sm:text-xl font-bold tracking-tight text-[#E0E5E2] group-hover:text-[#D4FF00] transition-colors">
                  SARADA PLANNING
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-[#D4FF00] text-black">
                  EST. 199X
                </span>
              </div>
              <p className="font-sans-editorial text-[10px] text-white/50 uppercase tracking-[0.25em]">
                Expert Accessory Consulting since 199X
              </p>
            </div>
          </a>

          {/* Desktop Navigation - Clean Editorial Upper Track */}
          <nav className="hidden xl:flex items-center gap-7 text-[12px] uppercase tracking-widest font-semibold text-white/70">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#D4FF00] transition-colors relative py-1 hover:opacity-100"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="header-consultation-btn"
              onClick={onOpenInquiry}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider font-bold bg-[#D4FF00] text-black hover:bg-[#e2ff40] transition-all cursor-pointer rounded-sm active:scale-95 shadow-md shadow-black/40"
            >
              <MessageSquare className="w-3.5 h-3.5 text-black" />
              <span>컨설팅 문의하기</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile menu toggle button */}
          <div className="xl:hidden flex items-center gap-2">
            <button
              id="header-mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-sm bg-[#161B19] border border-white/15 text-white/80 hover:text-white"
              aria-label="메뉴 열기"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-4 pt-4 pb-6 border-t border-white/10 bg-[#161B19] rounded-sm p-5 shadow-2xl space-y-4">
            <div className="grid grid-cols-2 gap-2 text-[12px] uppercase tracking-wider">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-white/80 hover:text-[#D4FF00] hover:bg-white/5 rounded-sm transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="pt-3 border-t border-white/10">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full py-3 text-center text-xs font-bold uppercase tracking-wider bg-[#D4FF00] text-black hover:bg-[#e2ff40] transition-all flex items-center justify-center gap-2 rounded-sm"
              >
                <MessageSquare className="w-4 h-4 text-black" />
                <span>컨설팅 무료 상담 신청하기</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
