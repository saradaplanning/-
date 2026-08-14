import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/landingData';
import { PortfolioItem } from '../types';
import { ArrowUpRight, X } from 'lucide-react';

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const categories = [
    { key: 'all', label: '전체 보기 (All)' },
    { key: 'bag', label: '가방 / Bag' },
    { key: 'wallet', label: '가죽소품 / Wallet' },
    { key: 'renewal', label: '브랜드 리뉴얼' },
    { key: 'lifestyle', label: '라이프스타일 굿즈' },
  ];

  const filteredItems =
    activeCategory === 'all'
      ? PORTFOLIO_DATA
      : PORTFOLIO_DATA.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-[#0A0F0D] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#161B19] border-l-2 border-[#D4FF00] text-[#D4FF00] text-[11px] font-bold uppercase tracking-widest mb-4 font-sans-editorial">
              <span>Directing Portfolio</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif-editorial italic font-bold text-[#E0E5E2] leading-tight mb-2">
              30년 노하우로 빚어낸 잡화 아카이브
            </h2>
            <p className="font-sans-editorial text-sm text-white/60">
              완판 신화를 기록한 시그니처 백부터 전통 브랜드의 대대적인 리뉴얼까지
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat.key
                    ? 'bg-[#D4FF00] text-black shadow-md'
                    : 'bg-white/[0.03] text-white/70 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedProject(item)}
              className="group bg-[#161B19] border border-white/10 hover:border-[#D4FF00]/50 overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161B19] via-transparent to-transparent opacity-90" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-black/80 text-[#D4FF00] border border-white/10 backdrop-blur-sm">
                      {item.categoryLabel}
                    </span>
                    <span className="p-1.5 bg-black/80 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#D4FF00] mb-1">
                    {item.clientType}
                  </div>
                  <h3 className="text-base sm:text-lg font-serif-editorial font-bold text-[#E0E5E2] mb-2 leading-snug group-hover:text-[#D4FF00] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans-editorial text-xs text-white/60 line-clamp-2 leading-relaxed mb-4">
                    {item.summary}
                  </p>

                  {/* Material tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {item.materials.slice(0, 2).map((mat, mIdx) => (
                      <span
                        key={mIdx}
                        className="px-2 py-0.5 text-[10px] bg-white/[0.04] text-white/70 border border-white/10"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Result Pill */}
              <div className="px-6 pb-6 pt-0">
                <div className="p-2.5 bg-black/40 border border-white/10 text-xs text-[#D4FF00] font-bold tracking-wide truncate font-sans-editorial">
                  ★ {item.result}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="bg-[#161B19] border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-1.5 bg-white/10 text-white/70 hover:text-white border border-white/20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden mb-6 bg-black">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 text-[10px] font-bold uppercase tracking-wider text-[#D4FF00] border border-white/20">
                {selectedProject.categoryLabel}
              </div>
            </div>

            <div className="text-xs font-mono text-[#D4FF00] uppercase tracking-wider mb-1">
              {selectedProject.clientType} · {selectedProject.timeline}
            </div>
            <h3 className="text-2xl font-serif-editorial font-bold text-[#E0E5E2] mb-3">
              {selectedProject.title}
            </h3>
            <p className="font-sans-editorial text-sm text-white/70 leading-relaxed mb-6">
              {selectedProject.summary}
            </p>

            <div className="space-y-4 mb-6">
              <div className="p-4 bg-white/[0.03] border border-white/10">
                <div className="text-xs font-bold text-[#D4FF00] uppercase tracking-wider mb-1">
                  핵심 디렉팅 포인트 (Key Highlight)
                </div>
                <p className="font-sans-editorial text-xs sm:text-sm text-white/90">
                  {selectedProject.keyHighlight}
                </p>
              </div>

              <div className="p-4 bg-black/40 border border-white/10">
                <div className="text-xs font-bold text-[#D4FF00] uppercase tracking-wider mb-2">
                  적용된 원부자재 스펙
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.materials.map((mat, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs bg-white/5 text-white/90 border border-white/15"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-[#D4FF00]/10 border border-[#D4FF00]/30 text-xs sm:text-sm font-bold text-[#D4FF00]">
                성과: {selectedProject.result}
              </div>
            </div>

            <button
              onClick={() => setSelectedProject(null)}
              className="w-full py-3.5 text-xs font-bold uppercase tracking-wider bg-[#D4FF00] hover:bg-[#e2ff40] text-black transition-colors text-center"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
