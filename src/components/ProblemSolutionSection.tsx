import React, { useState } from 'react';
import { PROBLEM_SOLUTION_DATA } from '../data/landingData';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export const ProblemSolutionSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section id="problem-solution" className="py-20 lg:py-28 bg-[#0A0F0D] relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-left md:text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#161B19] border-l-2 border-[#D4FF00] text-[#D4FF00] text-[11px] font-bold uppercase tracking-widest mb-4 font-sans-editorial">
            <span>Problem & Solution</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif-editorial italic font-bold text-[#E0E5E2] leading-tight mb-4">
            {PROBLEM_SOLUTION_DATA.title}
          </h2>
          <p className="font-sans-editorial text-sm sm:text-base text-white/60">
            {PROBLEM_SOLUTION_DATA.subtitle}
          </p>
        </div>

        {/* Editorial 3-Question Grid with Master Answers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
          {PROBLEM_SOLUTION_DATA.questions.map((item, idx) => {
            const isSelected = activeTab === idx;
            return (
              <div
                key={item.id}
                onClick={() => setActiveTab(idx)}
                className={`cursor-pointer p-6 sm:p-7 transition-all duration-300 relative flex flex-col justify-between border ${
                  isSelected
                    ? 'bg-[#161B19] border-l-4 border-l-[#D4FF00] border-white/20 shadow-2xl'
                    : 'bg-[#161B19]/70 border-l-2 border-l-white/20 border-white/10 hover:border-white/25 hover:bg-[#161B19]'
                }`}
              >
                <div>
                  {/* Question Number Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono font-bold tracking-widest text-[#D4FF00] uppercase">
                      {item.qNumber}
                    </span>
                    <span className="text-[11px] font-semibold text-white/60 uppercase tracking-wider">
                      {item.keyMetric}
                    </span>
                  </div>

                  {/* Question Title */}
                  <h3 className="text-lg sm:text-xl font-serif-editorial font-bold text-[#E0E5E2] leading-snug mb-5">
                    {item.question}
                  </h3>

                  {/* The Pain Point */}
                  <div className="mb-4 p-4 bg-white/[0.03] border-l border-red-400/40">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-red-400 mb-1 uppercase tracking-wider">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>초보 / 비전문가 런칭 시 병목</span>
                    </div>
                    <p className="font-serif-editorial italic text-xs text-white/70 leading-relaxed">
                      "{item.painPoint}"
                    </p>
                  </div>

                  {/* The Master Solution */}
                  <div className="p-4 bg-white/5 border-l-2 border-[#D4FF00]">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#D4FF00] mb-1.5 uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4FF00]" />
                      <span>{item.solutionTitle}</span>
                    </div>
                    <p className="font-sans-editorial text-xs sm:text-sm text-white/90 leading-relaxed">
                      {item.solutionDesc}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#D4FF00]">
                  <span className="text-[11px] uppercase tracking-wider font-semibold">사라다플래닝 솔루션 적용</span>
                  <ArrowRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-1 text-[#D4FF00]' : 'text-white/40'}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Master Statement Banner */}
        <div className="bg-[#161B19] border border-white/15 border-l-4 border-l-[#D4FF00] p-8 sm:p-10 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="inline-block mb-3">
              <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-[#D4FF00] text-black">
                DIRECTOR’S PHILOSOPHY
              </span>
            </div>
            <blockquote className="text-base sm:text-xl lg:text-2xl font-serif-editorial italic font-medium text-[#E0E5E2] leading-relaxed mb-4">
              "{PROBLEM_SOLUTION_DATA.masterQuote}"
            </blockquote>
            <p className="font-sans-editorial text-xs uppercase tracking-widest text-white/50">
              — 사라다플래닝 30년 잡화 수석 디렉터
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
