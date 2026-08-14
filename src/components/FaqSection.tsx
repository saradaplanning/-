import React, { useState } from 'react';
import { FAQ_DATA } from '../data/landingData';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#0A0F0D] relative border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-left md:text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#161B19] border-l-2 border-[#D4FF00] text-[#D4FF00] text-[11px] font-bold uppercase tracking-widest mb-4 font-sans-editorial">
            <span>FAQ</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif-editorial italic font-bold text-[#E0E5E2]">
            자주 묻는 질문
          </h2>
          <p className="font-sans-editorial text-xs sm:text-sm text-white/60 mt-2">
            잡화 컨설팅 및 생산 디렉팅 진행 전 궁금해하시는 사항을 모았습니다.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#161B19] border border-white/10 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                >
                  <span className="text-sm sm:text-base font-serif-editorial font-bold text-[#E0E5E2] flex items-center gap-3">
                    <span className="text-[#D4FF00] font-mono font-bold">Q.</span>
                    <span>{faq.q}</span>
                  </span>
                  <div className="p-1 bg-white/5 text-[#D4FF00] border border-white/10 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/10 bg-black/40 font-sans-editorial">
                    <div className="flex items-start gap-3 mt-2">
                      <span className="text-[#D4FF00] font-mono font-bold mt-0.5">A.</span>
                      <span>{faq.a}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
