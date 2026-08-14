import React from 'react';
import { STRENGTHS_DATA } from '../data/landingData';
import { Eye, Network, Compass, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const StrengthSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Eye':
        return <Eye className="w-5 h-5 text-[#D4FF00]" />;
      case 'Network':
        return <Network className="w-5 h-5 text-[#D4FF00]" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#D4FF00]" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-[#D4FF00]" />;
    }
  };

  return (
    <section id="strengths" className="py-20 lg:py-28 bg-[#0A0F0D] relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-left md:text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#161B19] border-l-2 border-[#D4FF00] text-[#D4FF00] text-[11px] font-bold uppercase tracking-widest mb-4 font-sans-editorial">
            <span>Why Sarada Planning</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif-editorial italic font-bold text-[#E0E5E2] leading-tight mb-4">
            사라다플래닝을 선택해야 하는<br />
            3대 핵심 이유
          </h2>
          <p className="font-sans-editorial text-sm sm:text-base text-white/60">
            30년의 세월 동안 축적된 시장 통찰, 제조 네트워크, 그리고 현장 중심의 실행력
          </p>
        </div>

        {/* 3 Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STRENGTHS_DATA.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#161B19] border border-white/10 hover:border-[#D4FF00]/40 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 group"
            >
              <div>
                {/* Icon & Tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 bg-white/5 border border-white/15 flex items-center justify-center">
                    {getIcon(item.icon)}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 bg-white/5 border border-white/10 text-[#D4FF00]">
                    {item.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-serif-editorial font-bold text-[#E0E5E2] mb-2 group-hover:text-[#D4FF00] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#D4FF00] mb-4">
                  {item.subtitle}
                </p>
                <p className="font-sans-editorial text-xs sm:text-sm text-white/70 leading-relaxed mb-6 font-normal">
                  {item.description}
                </p>
              </div>

              {/* Point Bullet List */}
              <div className="pt-5 border-t border-white/10 space-y-2.5">
                {item.points.map((pt, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2 text-xs text-white/90">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D4FF00] shrink-0 mt-0.5" />
                    <span className="leading-snug">{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Industry Credibility Callout */}
        <div className="mt-12 p-6 bg-[#161B19] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-2.5 h-2.5 bg-[#D4FF00] shrink-0" />
            <div>
              <div className="text-sm font-bold text-white">
                성수동 아틀리에 거리 & 경기 남부 피혁 단지 상시 현장 가동 중
              </div>
              <div className="font-sans-editorial text-xs text-white/50">
                파트너 브랜드의 샘플 및 양산 품질을 디렉터가 직접 현장에서 실시간 검수합니다.
              </div>
            </div>
          </div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#D4FF00] px-3 py-1.5 bg-white/5 border border-white/10 shrink-0">
            DIRECT ON-SITE SUPERVISION
          </div>
        </div>
      </div>
    </section>
  );
};
