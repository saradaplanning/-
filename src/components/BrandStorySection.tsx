import React, { useState } from 'react';
import { BRAND_STORY_DATA } from '../data/landingData';
import { Clock } from 'lucide-react';

export const BrandStorySection: React.FC = () => {
  const [selectedIngredient, setSelectedIngredient] = useState<number>(0);

  const ingredientDetails = [
    {
      title: '가죽 & 원피 (Fine Leather Selection)',
      role: '잡화의 질감과 내구성을 결정짓는 1차 원재료',
      desc: '이태리 베지터블 테라피 가죽부터 고내구성 방수 코팅 원단, 친환경 리사이클 레더까지. 디자인의 핏과 중량감에 꼭 맞는 원피를 발굴하고 매칭합니다.',
      spec: '텐션 강도 · 그레인 텍스처 · 피할(두께) 최적화',
    },
    {
      title: '금속 하드웨어 & 장식 (Signature Hardware)',
      role: '브랜드의 고급감과 시그니처 락인 요소',
      desc: '작은 리벳, 지퍼 풀러, 시그니처 잠금 버클 하나가 명품의 아우라를 완성합니다. 내식성 염수 분무 테스트를 거친 프리미엄 황동 금형을 설계합니다.',
      spec: '황동 캐스팅 · 니켈 프리 무광 도금 · 특수 각인',
    },
    {
      title: '보강재 & 구조 패턴 (Engineered Structure)',
      role: '시간이 흘러도 무너지지 않는 형태 안정성',
      desc: '겉으로 보이지 않지만 가방의 생명을 좌우하는 텍손, SL 보강재, 스폰지의 다중 본딩 구조. 30년간 쌓아온 황금 비율 배합으로 가볍고 탄탄하게 세웁니다.',
      spec: '다층 본딩 복합재 · 경량화 설계 · 처짐 방지',
    },
    {
      title: '브랜드 DNA & 정체성 (Brand Soul)',
      role: '소비자가 선택할 수밖에 없는 독창적인 존재 이유',
      desc: '단순한 레퍼런스 카피가 아닌, 브랜드가 지닌 가치관과 타겟 고객의 취향을 제품 구석구석에 녹여내어 독보적인 생존력을 부여합니다.',
      spec: '스토리텔링 · 시그니처 쉐입 · 차별화된 디테일',
    },
  ];

  return (
    <section id="brand-story" className="py-20 lg:py-28 bg-[#0A0F0D] relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-left md:text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#161B19] border-l-2 border-[#D4FF00] text-[#D4FF00] text-[11px] font-bold uppercase tracking-widest mb-4 font-sans-editorial">
            <span>Brand Story & Philosophy</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif-editorial italic font-bold text-[#E0E5E2] leading-tight mb-4">
            {BRAND_STORY_DATA.catchphrase}
          </h2>
          <p className="font-serif-editorial italic text-sm sm:text-base text-white/60 max-w-2xl mx-auto">
            "{BRAND_STORY_DATA.quote}"
          </p>
        </div>

        {/* 2-Column Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-16">
          {/* Left: Philosophy & Interactive Ingredient Selector */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-7 sm:p-8 bg-[#161B19] border border-white/10">
              <div className="flex items-center gap-2 text-xs font-bold text-[#D4FF00] tracking-widest uppercase mb-3 font-sans-editorial">
                <span>Philosophy</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif-editorial font-bold text-[#E0E5E2] mb-4">
                {BRAND_STORY_DATA.philosophy.title}
              </h3>
              <p className="font-sans-editorial text-sm text-white/70 leading-relaxed mb-6 font-normal">
                {BRAND_STORY_DATA.philosophy.description}
              </p>

              {/* Recipe Ingredients list */}
              <div className="space-y-2.5">
                <div className="text-[11px] font-bold text-white/40 uppercase tracking-widest mb-2 font-sans-editorial">
                  사라다플래닝의 4가지 핵심 원재료 레시피
                </div>
                {BRAND_STORY_DATA.philosophy.ingredients.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedIngredient(idx)}
                    className={`w-full text-left p-3.5 border transition-all flex items-start gap-3 cursor-pointer ${
                      selectedIngredient === idx
                        ? 'bg-white/10 border-[#D4FF00] text-white'
                        : 'bg-white/[0.02] border-white/10 hover:bg-white/5 hover:border-white/20 text-white/80'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                        selectedIngredient === idx
                          ? 'bg-[#D4FF00] text-black'
                          : 'bg-white/10 text-[#D4FF00]'
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <div>
                      <div className="text-sm font-semibold">
                        {item.name}
                      </div>
                      <div className="text-xs text-white/50 mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Selected Ingredient Recipe Visual Card & Professionalism */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-7 sm:p-8 bg-[#161B19] border border-white/10 border-t-2 border-t-[#D4FF00] relative overflow-hidden">
              <div className="text-xs font-mono text-[#D4FF00] tracking-widest uppercase mb-2">
                RECIPE INGREDIENT #0{selectedIngredient + 1}
              </div>
              <h4 className="text-xl font-serif-editorial font-bold text-[#E0E5E2] mb-2">
                {ingredientDetails[selectedIngredient].title}
              </h4>
              <div className="inline-block px-2.5 py-1 bg-white/5 border border-white/10 text-[#D4FF00] text-xs font-bold uppercase tracking-wider mb-4">
                {ingredientDetails[selectedIngredient].role}
              </div>
              <p className="font-sans-editorial text-sm text-white/70 leading-relaxed mb-5">
                {ingredientDetails[selectedIngredient].desc}
              </p>

              <div className="p-4 bg-black/40 border border-white/10 flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-white/50">마스터 감수 규격</span>
                <span className="text-xs font-semibold text-[#D4FF00]">
                  {ingredientDetails[selectedIngredient].spec}
                </span>
              </div>
            </div>

            {/* Professionalism Box */}
            <div className="p-7 sm:p-8 bg-[#161B19] border border-white/10">
              <div className="flex items-center gap-2 text-xs font-bold text-[#D4FF00] tracking-widest uppercase mb-3 font-sans-editorial">
                <Clock className="w-3.5 h-3.5 text-[#D4FF00]" />
                <span>Professionalism</span>
              </div>
              <h3 className="text-lg sm:text-xl font-serif-editorial font-bold text-[#E0E5E2] mb-3">
                {BRAND_STORY_DATA.professionalism.title}
              </h3>
              <p className="font-sans-editorial text-xs sm:text-sm text-white/70 leading-relaxed">
                {BRAND_STORY_DATA.professionalism.description}
              </p>
            </div>
          </div>
        </div>

        {/* 30-Year Heritage Milestones Timeline */}
        <div className="p-8 sm:p-10 bg-[#161B19] border border-white/10">
          <div className="text-left md:text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-mono text-[#D4FF00] uppercase tracking-widest">
              30-YEAR TIMELINE & EVOLUTION
            </span>
            <h4 className="text-xl sm:text-2xl font-serif-editorial italic font-bold text-[#E0E5E2] mt-1">
              199X년부터 이어진 잡화 외길의 여정
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {BRAND_STORY_DATA.professionalism.milestones.map((item, idx) => (
              <div
                key={idx}
                className="relative p-5 bg-white/[0.02] border border-white/10 hover:border-[#D4FF00]/40 transition-colors"
              >
                <div className="text-2xl font-serif-editorial font-bold text-[#D4FF00] mb-2">
                  {item.year}
                </div>
                <h5 className="text-sm font-bold text-[#E0E5E2] mb-1.5 leading-snug">
                  {item.title}
                </h5>
                <p className="font-sans-editorial text-xs text-white/50 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
