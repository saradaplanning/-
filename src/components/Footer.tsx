import React from 'react';
import { CONTACT_INFO } from '../data/landingData';
import { ArrowUp, Instagram, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0F0D] border-t border-white/10 py-14 text-white/60 relative font-sans-editorial">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#D4FF00] text-black flex items-center justify-center font-serif-editorial font-bold text-lg">
                S
              </div>
              <span className="font-serif-editorial text-lg font-bold tracking-widest text-[#E0E5E2] uppercase">
                SARADA PLANNING
              </span>
            </div>
            <p className="text-xs text-white/60 leading-relaxed max-w-sm">
              30년 잡화 외길, 당신의 브랜드에 ‘팔리는 철학’을 입힙니다. 디자인 기획부터 패턴 도식화, 원부자재 소싱, 공장 양산 감수까지 잡화 브랜딩의 전 과정을 함께합니다.
            </p>
            <div className="flex items-center gap-3 text-[11px] font-mono tracking-widest text-[#D4FF00] uppercase">
              <span>EST. 1990s</span>
              <span>·</span>
              <span>SEONGSU LEATHER ATELIER</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2 text-xs">
            <div className="text-xs font-bold text-white uppercase tracking-widest mb-3">
              Consulting Areas
            </div>
            <ul className="space-y-2 text-white/60">
              <li>
                <a href="#services" className="hover:text-[#D4FF00] transition-colors">
                  신규 브랜드 런칭 컨설팅
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D4FF00] transition-colors">
                  디자인 디렉팅 & 테크팩
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D4FF00] transition-colors">
                  생산 및 소싱 가이드
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D4FF00] transition-colors">
                  브랜드 리뉴얼 (Turnaround)
                </a>
              </li>
              <li>
                <a href="#diagnostic" className="hover:text-[#D4FF00] transition-colors">
                  잡화 런칭 준비도 진단
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Direct Info */}
          <div className="md:col-span-4 space-y-2 text-xs">
            <div className="text-xs font-bold text-white uppercase tracking-widest mb-3">
              Contact & Studio
            </div>
            <div className="space-y-2 text-white/70">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D4FF00]" />
                <span>{CONTACT_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Instagram className="w-3.5 h-3.5 text-[#D4FF00]" />
                <span>{CONTACT_INFO.instagram}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4FF00] shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/40">
          <div>
            © {new Date().getFullYear()} 사라다플래닝 (Sarada Planning). All rights reserved.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-[#D4FF00] border border-white/15 transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
