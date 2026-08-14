import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/landingData';
import { ServiceItem, ServiceId } from '../types';
import {
  Sparkles,
  PencilRuler,
  Factory,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
  Users,
  FileCheck,
  X,
  Layers
} from 'lucide-react';

interface KeyServicesSectionProps {
  onSelectServiceForInquiry: (serviceId: ServiceId) => void;
}

export const KeyServicesSection: React.FC<KeyServicesSectionProps> = ({
  onSelectServiceForInquiry,
}) => {
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-[#D4FF00]" />;
      case 'PencilRuler':
        return <PencilRuler className="w-4 h-4 text-[#D4FF00]" />;
      case 'Factory':
        return <Factory className="w-4 h-4 text-[#D4FF00]" />;
      case 'RefreshCw':
        return <RefreshCw className="w-4 h-4 text-[#D4FF00]" />;
      default:
        return <Layers className="w-4 h-4 text-[#D4FF00]" />;
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#0A0F0D] relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-left md:text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#161B19] border-l-2 border-[#D4FF00] text-[#D4FF00] text-[11px] font-bold uppercase tracking-widest mb-4 font-sans-editorial">
            <span>Key Services</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif-editorial italic font-bold text-[#E0E5E2] leading-tight mb-4">
            잡화 런칭 & 성장을 위한<br />
            4대 핵심 컨설팅 영역
          </h2>
          <p className="font-sans-editorial text-sm sm:text-base text-white/60">
            브랜드의 현재 단계와 필요에 맞춰 기획, 디자인 도식화, 소싱 감수, 리뉴얼을 맞춤형으로 제공합니다.
          </p>
        </div>

        {/* 4 Key Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-[#161B19] border border-white/10 hover:border-[#D4FF00]/40 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 group"
            >
              <div>
                {/* Card Top */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-white/5 border border-white/15 flex items-center justify-center">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <span className="text-[11px] font-mono font-bold text-[#D4FF00] tracking-widest uppercase">
                      SERVICE 0{service.number}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 bg-white/5 border border-white/10 text-white/70">
                    {service.tag}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="text-xl sm:text-2xl font-serif-editorial font-bold text-[#E0E5E2] mb-2 group-hover:text-[#D4FF00] transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#D4FF00] mb-4">
                  {service.subtitle}
                </p>
                <p className="font-sans-editorial text-xs sm:text-sm text-white/70 leading-relaxed mb-6 font-normal">
                  {service.description}
                </p>

                {/* Target & Deliverables summary */}
                <div className="space-y-3 pt-4 border-t border-white/10 mb-6">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#D4FF00] uppercase tracking-wider mb-1.5">
                      <Users className="w-3.5 h-3.5" />
                      <span>추천 대상</span>
                    </div>
                    <ul className="space-y-1 text-xs text-white/60">
                      {service.targets.slice(0, 2).map((target, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-1.5">
                          <span className="text-[#D4FF00] mt-0.5">•</span>
                          <span>{target}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#D4FF00] uppercase tracking-wider mb-1.5">
                      <FileCheck className="w-3.5 h-3.5" />
                      <span>핵심 제공 산출물</span>
                    </div>
                    <ul className="space-y-1 text-xs text-white/90">
                      {service.deliverables.slice(0, 2).map((del, dIdx) => (
                        <li key={dIdx} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4FF00] shrink-0" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => onSelectServiceForInquiry(service.id)}
                  className="flex-1 py-3 px-4 text-xs uppercase tracking-wider font-bold bg-[#D4FF00] text-black hover:bg-[#e2ff40] transition-colors flex items-center justify-center gap-1.5 cursor-pointer rounded-none sm:rounded-sm shadow-md"
                >
                  <span>이 서비스로 문의하기</span>
                  <ArrowRight className="w-3.5 h-3.5 text-black" />
                </button>
                <button
                  onClick={() => setActiveModalService(service)}
                  className="py-3 px-4 text-xs uppercase tracking-wider font-semibold border border-white/20 hover:bg-white/5 text-white transition-colors cursor-pointer rounded-none sm:rounded-sm"
                >
                  <span>상세 프로세스</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#161B19] border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setActiveModalService(null)}
              className="absolute top-5 right-5 p-1.5 bg-white/10 text-white/70 hover:text-white border border-white/20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-mono text-[#D4FF00] tracking-widest uppercase mb-2">
              <span>SERVICE 0{activeModalService.number}</span>
              <span>·</span>
              <span>{activeModalService.tag}</span>
            </div>

            <h3 className="text-2xl font-serif-editorial font-bold text-[#E0E5E2] mb-1">
              {activeModalService.title}
            </h3>
            <p className="text-sm text-[#D4FF00] mb-4">
              {activeModalService.subtitle}
            </p>
            <p className="font-sans-editorial text-sm text-white/70 leading-relaxed mb-6">
              {activeModalService.description}
            </p>

            {/* 3-Step Pipeline */}
            <div className="mb-6">
              <h4 className="text-xs font-bold text-[#D4FF00] uppercase tracking-widest mb-3">
                진행 프로세스 & 마일스톤
              </h4>
              <div className="space-y-3">
                {activeModalService.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white/[0.03] border border-white/10 flex items-start gap-3"
                  >
                    <span className="text-xs font-bold font-mono text-black bg-[#D4FF00] px-2 py-0.5 shrink-0 mt-0.5">
                      {st.step}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-white">
                        {st.title}
                      </div>
                      <div className="text-xs text-white/50 mt-0.5">
                        {st.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables */}
            <div className="mb-8 p-4 bg-black/40 border border-white/10">
              <h4 className="text-xs font-bold text-[#D4FF00] uppercase tracking-widest mb-2">
                최종 전달 산출물 목록
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeModalService.deliverables.map((del, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-white/90">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D4FF00] shrink-0" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Bottom CTA */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  const sId = activeModalService.id;
                  setActiveModalService(null);
                  onSelectServiceForInquiry(sId);
                }}
                className="flex-1 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#D4FF00] hover:bg-[#e2ff40] text-black transition-colors flex items-center justify-center gap-2"
              >
                <span>이 서비스로 1:1 상담 예약하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
