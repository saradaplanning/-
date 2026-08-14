import React from 'react';
import { HERO_DATA } from '../data/landingData';
import { ArrowRight, Sparkles, Compass } from 'lucide-react';

interface HeroSectionProps {
  onOpenInquiry: () => void;
  onExplorePortfolio: () => void;
  onStartDiagnostic: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenInquiry,
  onExplorePortfolio,
  onStartDiagnostic,
}) => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-[#0A0F0D]"
    >
      {/* Background with luxury craftsman studio overlay & subtle dark atelier atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Background Image: Atelier leathercraft workshop */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-luminosity scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=2000&q=80')",
          }}
        />
        {/* Deep Charcoal Gradient masks */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0D] via-[#0A0F0D]/90 to-[#050807]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_20%,rgba(212,255,0,0.06),transparent_70%)]" />

        {/* Decorative Grid Lines (Craftsman Techpack pattern) */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #D4FF00 1px, transparent 1px), linear-gradient(to bottom, #D4FF00 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Editorial Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4FF00] text-black text-[11px] font-bold uppercase tracking-wider mb-8 shadow-sm">
          <span>{HERO_DATA.badge}</span>
        </div>

        {/* Main Headline - Editorial Italic Serif */}
        <h1
          id="hero-main-title"
          className="font-serif-editorial italic text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#E0E5E2] leading-[1.08] sm:leading-[1.05] max-w-4xl mx-auto mb-7"
        >
          30년 잡화 외길,
          <br />
          당신의 브랜드에{' '}
          <span className="text-[#D4FF00] not-italic font-bold">
            ‘팔리는 철학’
          </span>
          을 입힙니다.
        </h1>

        {/* Sub Copy */}
        <p
          id="hero-sub-title"
          className="font-sans-editorial text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed mb-10 font-normal"
        >
          {HERO_DATA.subTitle}
        </p>

        {/* CTA Button Group */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-14">
          <button
            id="hero-cta-inquiry-btn"
            onClick={onOpenInquiry}
            className="w-full sm:w-auto px-8 py-4 bg-[#D4FF00] text-black font-bold text-sm uppercase tracking-wider hover:bg-[#e2ff40] transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-none sm:rounded-sm active:scale-98 shadow-lg shadow-black/60"
          >
            <span>컨설팅 문의하기</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>

          <button
            id="hero-cta-portfolio-btn"
            onClick={onExplorePortfolio}
            className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:bg-white/5 text-white font-bold text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-none sm:rounded-sm"
          >
            <span>포트폴리오 확인</span>
          </button>

          <button
            id="hero-cta-diagnostic-btn"
            onClick={onStartDiagnostic}
            className="w-full sm:w-auto px-6 py-4 border border-[#D4FF00]/30 hover:border-[#D4FF00] text-[#D4FF00] hover:bg-[#D4FF00]/5 font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-none sm:rounded-sm"
          >
            <Sparkles className="w-4 h-4 text-[#D4FF00]" />
            <span>3분 런칭 자가진단</span>
          </button>
        </div>

        {/* Trust Proof Metrics Strip - Magazine Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-8 border-t border-white/10">
          {HERO_DATA.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 bg-[#161B19] border border-white/10 text-left hover:border-[#D4FF00]/40 transition-colors"
            >
              <div className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#D4FF00] mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-white">
                {stat.label}
              </div>
              <div className="text-[11px] text-white/50 truncate mt-1">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

