import React, { useState, useEffect } from 'react';
import { CONTACT_INFO, SERVICES_DATA } from '../data/landingData';
import { InquiryForm, ServiceId } from '../types';
import {
  Send,
  CheckCircle2,
  Mail,
  Instagram,
  MapPin,
  Clock,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface ContactSectionProps {
  initialServiceId?: ServiceId | null;
  initialNote?: string;
  onClearInitialService?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialServiceId,
  initialNote,
  onClearInitialService,
}) => {
  const [formData, setFormData] = useState<InquiryForm>({
    name: '',
    phone: '',
    email: '',
    brandName: '',
    serviceType: ['launch'],
    projectStage: 'concept',
    budgetRange: 'negotiable',
    targetLaunchDate: '3_months',
    message: '',
    agreedPrivacy: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Sync incoming props from service cards or diagnostic tool
  useEffect(() => {
    if (initialServiceId) {
      setFormData((prev) => ({
        ...prev,
        serviceType: [initialServiceId],
      }));
    }
    if (initialNote) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message ? `${prev.message}\n\n${initialNote}` : initialNote,
      }));
    }
  }, [initialServiceId, initialNote]);

  const handleToggleService = (sId: ServiceId) => {
    setFormData((prev) => {
      const exists = prev.serviceType.includes(sId);
      if (exists) {
        if (prev.serviceType.length === 1) return prev; // keep at least 1
        return { ...prev, serviceType: prev.serviceType.filter((id) => id !== sId) };
      } else {
        return { ...prev, serviceType: [...prev.serviceType, sId] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('성함과 연락처는 필수 입력 항목입니다.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      brandName: '',
      serviceType: ['launch'],
      projectStage: 'concept',
      budgetRange: 'negotiable',
      targetLaunchDate: '3_months',
      message: '',
      agreedPrivacy: true,
    });
    if (onClearInitialService) {
      onClearInitialService();
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#0A0F0D] relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-left md:text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#161B19] border-l-2 border-[#D4FF00] text-[#D4FF00] text-[11px] font-bold uppercase tracking-widest mb-4 font-sans-editorial">
            <span>Consultation & Contact</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif-editorial italic font-bold text-[#E0E5E2] leading-tight mb-4">
            30년 잡화 마스터와의 1:1 컨설팅 상담 신청
          </h2>
          <p className="font-sans-editorial text-sm sm:text-base text-white/60">
            대표님의 브랜드 아이디어와 일정, 고민 중인 부분을 남겨주시면 24시간 이내에 직접 검토 후 연락드립니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Contact Information & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 sm:p-8 bg-[#161B19] border border-white/10 shadow-xl">
              <h3 className="text-xl font-serif-editorial font-bold text-[#E0E5E2] mb-1">
                사라다플래닝 아뜰리에
              </h3>
              <p className="text-xs font-mono uppercase tracking-widest text-[#D4FF00] mb-6">
                SARADA PLANNING LEATHER GOODS & BAG STUDIO
              </p>

              <div className="space-y-4 font-sans-editorial">
                {/* Email item */}
                <div className="p-3.5 bg-white/[0.03] border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/5 border border-white/10 flex items-center justify-center text-[#D4FF00]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-white/40">공식 문의 이메일</div>
                      <div className="text-xs sm:text-sm font-semibold text-white">
                        {CONTACT_INFO.email}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-[#D4FF00] border border-white/15 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? '복사됨!' : '복사'}
                  </button>
                </div>

                {/* Instagram item */}
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-white/[0.03] border border-white/10 hover:border-[#D4FF00]/40 transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/5 border border-white/10 flex items-center justify-center text-[#D4FF00]">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-white/40">공식 인스타그램</div>
                      <div className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#D4FF00] transition-colors">
                        {CONTACT_INFO.instagram}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-[#D4FF00]" />
                </a>

                {/* Address item */}
                <div className="p-3.5 bg-white/[0.03] border border-white/10 flex items-start gap-3">
                  <div className="w-8 h-8 bg-white/5 border border-white/10 flex items-center justify-center text-[#D4FF00] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-white/40">사무실 / 스튜디오 위치</div>
                    <div className="text-xs sm:text-sm font-medium text-white/90 leading-snug">
                      {CONTACT_INFO.address}
                    </div>
                    <div className="text-[11px] text-[#D4FF00] mt-0.5">
                      (성수역 도보 5분 거리 / 미팅 사전 예약제)
                    </div>
                  </div>
                </div>

                {/* Working hours */}
                <div className="p-3.5 bg-white/[0.03] border border-white/10 flex items-start gap-3">
                  <div className="w-8 h-8 bg-white/5 border border-white/10 flex items-center justify-center text-[#D4FF00] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-white/40">상담 운영 시간</div>
                    <div className="text-xs sm:text-sm font-medium text-white/90">
                      {CONTACT_INFO.workingHours}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Guarantee Box */}
            <div className="p-6 bg-[#161B19] border border-white/10 font-sans-editorial">
              <div className="flex items-center gap-2 text-xs font-bold text-[#D4FF00] uppercase tracking-wider mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>비밀유지협약(NDA) 철저 준수</span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                대표님께서 제공해주신 디자인 아이디어, 브랜드 기획안, 제품 사양 정보는 컨설팅 외 목적으로 절대 무단 사용되거나 외부에 공개되지 않습니다.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Application Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-9 bg-[#161B19] border border-white/10 shadow-2xl relative">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5 font-sans-editorial">
                  <div className="border-b border-white/10 pb-4 mb-2">
                    <h3 className="text-lg sm:text-xl font-serif-editorial font-bold text-[#E0E5E2]">
                      1:1 컨설팅 의뢰서 작성
                    </h3>
                    <p className="text-xs text-white/50 mt-0.5">
                      빠른 검토를 위해 아래 정보를 작성해 주시면 최적의 담당 디렉터가 회신드립니다.
                    </p>
                  </div>

                  {/* 1. Client Basic Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                        성함 / 직함 <span className="text-[#D4FF00]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="예: 홍길동 대표"
                        className="w-full px-3.5 py-2.5 bg-white/[0.03] border border-white/15 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#D4FF00]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                        연락처 (휴대폰 번호) <span className="text-[#D4FF00]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="예: 010-1234-5678"
                        className="w-full px-3.5 py-2.5 bg-white/[0.03] border border-white/15 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#D4FF00]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                        이메일 주소 <span className="text-[#D4FF00]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="예: brand@company.com"
                        className="w-full px-3.5 py-2.5 bg-white/[0.03] border border-white/15 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#D4FF00]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                        브랜드명 (또는 프로젝트명)
                      </label>
                      <input
                        type="text"
                        value={formData.brandName}
                        onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                        placeholder="예: 사라다 스튜디오 (준비 중인 경우 미정)"
                        className="w-full px-3.5 py-2.5 bg-white/[0.03] border border-white/15 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#D4FF00]"
                      />
                    </div>
                  </div>

                  {/* 2. Service Selection Chips */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                      희망 컨설팅 서비스 <span className="text-white/40">(복수 선택 가능)</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {SERVICES_DATA.map((srv) => {
                        const isSelected = formData.serviceType.includes(srv.id);
                        return (
                          <button
                            type="button"
                            key={srv.id}
                            onClick={() => handleToggleService(srv.id)}
                            className={`p-2.5 text-left border text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                              isSelected
                                ? 'bg-[#D4FF00] border-[#D4FF00] text-black'
                                : 'bg-white/[0.02] border-white/10 text-white/70 hover:text-white hover:bg-white/5'
                            }`}
                          >
                            <span>{srv.title}</span>
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-black" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Project Stage & Target Launch Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                        현재 준비 상태
                      </label>
                      <select
                        value={formData.projectStage}
                        onChange={(e) => setFormData({ ...formData, projectStage: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#0A0F0D] border border-white/15 text-xs text-white focus:outline-none focus:border-[#D4FF00]"
                      >
                        <option value="concept">초기 컨셉 구상 단계 (스케치 전)</option>
                        <option value="sketch">기본 스케치 완료 (도식화/테크팩 필요)</option>
                        <option value="sample">샘플 제작 및 공장 수배 단계</option>
                        <option value="renewal">기존 브랜드 라인업 리뉴얼 희망</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                        목표 런칭(출시) 시점
                      </label>
                      <select
                        value={formData.targetLaunchDate}
                        onChange={(e) => setFormData({ ...formData, targetLaunchDate: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#0A0F0D] border border-white/15 text-xs text-white focus:outline-none focus:border-[#D4FF00]"
                      >
                        <option value="urgent">1~2개월 이내 (긴급)</option>
                        <option value="3_months">3~4개월 이내 (표준 시즌)</option>
                        <option value="6_months">5~6개월 이상</option>
                        <option value="consult">상담 후 결정</option>
                      </select>
                    </div>
                  </div>

                  {/* 4. Message & Details */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                      문의 내용 및 주요 고민 사항
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="제품의 카테고리(예: 소가죽 토트백 2종), 타겟 가격대, 가장 해결하고 싶은 부분(단가, 공장, 도식화 등)을 자유롭게 기재해 주세요."
                      className="w-full px-3.5 py-2.5 bg-white/[0.03] border border-white/15 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4FF00] resize-none"
                    />
                  </div>

                  {/* Privacy Policy Check */}
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="privacy-check"
                      checked={formData.agreedPrivacy}
                      onChange={(e) => setFormData({ ...formData, agreedPrivacy: e.target.checked })}
                      className="accent-[#D4FF00] bg-black"
                    />
                    <label htmlFor="privacy-check" className="text-xs text-white/60 cursor-pointer">
                      개인정보 수집 및 상담 목적의 연락에 동의합니다.
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 text-xs font-bold uppercase tracking-wider bg-[#D4FF00] hover:bg-[#e2ff40] text-black shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span>접수 처리 중...</span>
                    ) : (
                      <>
                        <span>1:1 컨설팅 상담 신청하기</span>
                        <Send className="w-4 h-4 text-black" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Success Screen */
                <div className="text-center py-10 space-y-5 animate-fade-in font-sans-editorial">
                  <div className="w-14 h-14 bg-[#D4FF00] text-black flex items-center justify-center mx-auto shadow-lg">
                    <CheckCircle2 className="w-8 h-8 text-black" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-serif-editorial font-bold text-[#E0E5E2] mb-2">
                      상담 신청이 성공적으로 접수되었습니다
                    </h4>
                    <p className="text-xs sm:text-sm text-white/70 max-w-md mx-auto leading-relaxed">
                      작성해주신 <span className="text-[#D4FF00] font-bold">{formData.brandName || formData.name}</span> 님의 의뢰 내용을 30년 마스터 디렉터가 직접 검토 후, 기재해주신 연락처({formData.phone})로 24시간 이내에 안내드리겠습니다.
                    </p>
                  </div>

                  <div className="p-4 bg-white/[0.03] border border-white/10 text-left text-xs text-white/80 space-y-1.5 max-w-md mx-auto">
                    <div>• 신청자: {formData.name} ({formData.phone})</div>
                    <div>• 브랜드/프로젝트: {formData.brandName || '미정'}</div>
                    <div>• 선택 서비스: {formData.serviceType.join(', ')}</div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={handleResetForm}
                      className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-[#D4FF00] border border-white/20 transition-colors"
                    >
                      추가 문의 작성하기
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
