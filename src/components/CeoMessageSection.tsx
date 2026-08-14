import React from 'react';
import { CEO_MESSAGE_DATA } from '../data/landingData';
import { Quote, CheckCircle2 } from 'lucide-react';

export const CeoMessageSection: React.FC = () => {
  return (
    <section id="ceo-message" className="py-20 lg:py-28 bg-[#0A0F0D] relative overflow-hidden border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#161B19] border border-white/10 p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
          {/* Subtle watermark background */}
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Quote className="w-64 h-64 text-white" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Master Director Image / Workshop Portrait */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm">
                <div className="relative overflow-hidden border border-white/15 bg-black shadow-2xl aspect-[4/5]">
                  <img
                    src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80"
                    alt="사라다플래닝 대표 마스터 디렉터"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-85" />

                  {/* Badge at bottom of photo */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 bg-black/90 border border-white/15 backdrop-blur-md">
                    <div className="text-xs font-serif-editorial font-bold text-white">
                      사라다플래닝 대표 디렉터
                    </div>
                    <div className="text-[10px] font-mono text-[#D4FF00] tracking-widest uppercase mt-0.5">
                      30 Years Leather Craft & Design Master
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Message & Career */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border-l-2 border-[#D4FF00] text-[#D4FF00] text-[11px] font-bold uppercase tracking-widest font-sans-editorial">
                <span>Message from CEO & Master</span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif-editorial italic font-bold text-[#E0E5E2] leading-snug">
                “잡화는 몸에 가장 가까이 닿는 예술이자 공학입니다.”
              </h3>

              <blockquote className="text-base sm:text-lg text-white/80 font-serif-editorial leading-relaxed border-l-2 border-[#D4FF00] pl-4 py-1 italic">
                {CEO_MESSAGE_DATA.quote}
              </blockquote>

              {/* Signature Block */}
              <div className="pt-2">
                <div className="text-base font-bold text-white font-serif-editorial">
                  {CEO_MESSAGE_DATA.name}
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#D4FF00]">
                  {CEO_MESSAGE_DATA.title}
                </div>
              </div>

              {/* Career Highlights Bullet List */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2">
                  DIRECTOR KEY PROFILE
                </div>
                {CEO_MESSAGE_DATA.careerHighlights.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-white/80 font-sans-editorial">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D4FF00] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
