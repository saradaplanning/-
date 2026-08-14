import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ArrowRight, RotateCcw, Check } from 'lucide-react';
import { ServiceId } from '../types';

interface DiagnosticToolProps {
  onApplyDiagnosticToInquiry: (serviceId: ServiceId, stageNote: string) => void;
}

export const DiagnosticTool: React.FC<DiagnosticToolProps> = ({
  onApplyDiagnosticToInquiry,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{
    category: string;
    stage: string;
    painPoint: string;
    timeline: string;
  }>({
    category: '',
    stage: '',
    painPoint: '',
    timeline: '',
  });

  const questions = [
    {
      id: 'category',
      title: 'Q1. 런칭 또는 리뉴얼을 희망하는 주력 잡화 아이템은 무엇인가요?',
      subtitle: '브랜드의 주력 시그니처가 될 카테고리를 선택해 주세요.',
      options: [
        { label: '가방 (토트백 / 숄더백 / 백팩 / 크로스)', value: 'bag' },
        { label: '가죽 소품 (지갑 / 카드홀더 / 파우치 / 벨트)', value: 'wallet' },
        { label: '패션 액세서리 및 라이프스타일 굿즈', value: 'lifestyle' },
        { label: '다양한 카테고리의 풀 라인업 컬렉션', value: 'collection' },
      ],
    },
    {
      id: 'stage',
      title: 'Q2. 현재 프로젝트의 진행 단계는 어디에 해당하나요?',
      subtitle: '현재 팀의 실질적인 준비 상태를 선택해 주세요.',
      options: [
        { label: '아이디어 구상 및 초기 브랜드 컨셉 설정 단계', value: 'concept' },
        { label: '디자인 스케치는 있으나 도식화/테크팩이 없는 상태', value: 'sketch' },
        { label: '공장 소싱 및 원부자재 매칭, 샘플 감수가 필요한 상태', value: 'sourcing' },
        { label: '기존 제품의 매출 부진으로 전면 리뉴얼이 필요한 상태', value: 'renewal' },
      ],
    },
    {
      id: 'painPoint',
      title: 'Q3. 가장 크게 느끼는 현실적인 고민과 병목은 무엇인가요?',
      subtitle: '전문가의 손길이 가장 시급한 영역을 선택해 주세요.',
      options: [
        { label: '생산 단가 및 로스율 통제 (타겟 소비자가 맞추기)', value: 'cost' },
        { label: '양산 제품의 완성도 및 불량률 제로화 (공장 핸들링)', value: 'quality' },
        { label: '차별화된 디자인 시그니처 및 브랜드 아이덴티티 구축', value: 'identity' },
        { label: '믿을 수 있는 A급 제조 공장 섭외 및 소통', value: 'network' },
      ],
    },
    {
      id: 'timeline',
      title: 'Q4. 목표로 하시는 출시(또는 양산 완료) 시점은 언제인가요?',
      subtitle: '희망하시는 마일스톤 일정을 선택해 주세요.',
      options: [
        { label: '1~2개월 이내 (긴급 샘플 및 단품 런칭)', value: 'urgent' },
        { label: '3~4개월 이내 (표준 시즌 런칭)', value: 'standard' },
        { label: '5~6개월 이상 (충분한 기획 및 프리미엄 라인)', value: 'flexible' },
        { label: '일정 협의 후 최적 마일스톤 수립 희망', value: 'consult' },
      ],
    },
  ];

  const handleSelectOption = (value: string) => {
    const qKey = questions[currentStep].id as keyof typeof answers;
    setAnswers((prev) => ({ ...prev, [qKey]: value }));

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(questions.length); // Result screen
    }
  };

  const getRecommendedService = (): {
    serviceId: ServiceId;
    serviceName: string;
    analysis: string;
    actionPlan: string[];
  } => {
    if (answers.stage === 'renewal') {
      return {
        serviceId: 'renewal',
        serviceName: '브랜드 리뉴얼 (Turnaround)',
        analysis: '기존 제품의 디자인 분석 및 비효율 공정 통폐합을 통해 2030 타겟 킬러 아이템으로 재탄생시키는 리뉴얼 전략이 적합합니다.',
        actionPlan: [
          'AS-IS 기존 제품군 디자인 및 원가 정밀 진단',
          '시그니처 캡슐 라인업 재편 및 현대적 모던화',
          '재고 자재 활용 및 생산 단가 구조 혁신',
        ],
      };
    }
    if (answers.stage === 'sourcing' || answers.painPoint === 'network' || answers.painPoint === 'quality') {
      return {
        serviceId: 'sourcing',
        serviceName: '생산 및 소싱 가이드',
        analysis: '디자인의 완성도를 공장에서 완벽하게 구현하고, 최적의 원부자재 매칭과 A급 공장 감수를 통해 불량을 차단하는 가이드가 최우선입니다.',
        actionPlan: [
          '30년 네트워크 기반 성수동/수도권 최적 공장 매칭',
          '원피 및 보강재 황금 배합 사양서 제작',
          '1차 가봉부터 최종 골든 샘플까지 현장 직결 감수',
        ],
      };
    }
    if (answers.stage === 'sketch' || answers.painPoint === 'cost') {
      return {
        serviceId: 'directing',
        serviceName: '디자인 디렉팅 & 테크팩 제작',
        analysis: '아이디어를 공장 기술자가 오해 없이 정확히 제작할 수 있도록 정밀 도식화와 원가 최적화 테크팩(작업지시서)을 수립해야 합니다.',
        actionPlan: [
          '봉제 횟수 및 가죽 로스율을 계산한 정밀 도식화',
          '규격화된 바늘땀(SPI), 보강재, 기매 사양 명시',
          '타겟 원가에 맞춘 구조 단순화 및 심미성 유지',
        ],
      };
    }
    return {
      serviceId: 'launch',
      serviceName: '신규 브랜드 런칭 컨설팅',
      analysis: '첫 잡화 런칭인 만큼, 브랜드 컨셉 설정부터 시그니처 킬러 아이템 1~3종 기획 및 런칭 로드맵 전반을 마스터링하는 종합 컨설팅을 추천합니다.',
      actionPlan: [
        '타겟 고객층 페르소나 및 시장 포지셔닝 수립',
        '시그니처 킬러 아이템 기획 및 무드보드 완성',
        '기획 → 샘플 → 양산 → 런칭 전 주기 로드맵 수립',
      ],
    };
  };

  const recommendation = getRecommendedService();

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({ category: '', stage: '', painPoint: '', timeline: '' });
  };

  return (
    <section id="diagnostic" className="py-20 lg:py-28 bg-[#0A0F0D] relative border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-left md:text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#161B19] border-l-2 border-[#D4FF00] text-[#D4FF00] text-[11px] font-bold uppercase tracking-widest mb-4 font-sans-editorial">
            <span>Interactive Diagnostic</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif-editorial italic font-bold text-[#E0E5E2] leading-tight mb-3">
            우리 브랜드 잡화 런칭 준비도 진단
          </h2>
          <p className="font-sans-editorial text-xs sm:text-sm text-white/60">
            4개의 간단한 질문으로 현재 프로젝트의 병목을 진단하고, 30년 마스터의 최적 맞춤 솔루션을 확인하세요.
          </p>
        </div>

        {/* Diagnostic Box Container */}
        <div className="bg-[#161B19] border border-white/10 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {currentStep < questions.length ? (
            <div>
              {/* Progress bar */}
              <div className="mb-8">
                <div className="flex items-center justify-between text-xs text-[#D4FF00] font-mono tracking-widest uppercase mb-2">
                  <span>STEP 0{currentStep + 1} / 04</span>
                  <span>진행률 {Math.round(((currentStep + 1) / 4) * 100)}%</span>
                </div>
                <div className="w-full h-1 bg-white/10">
                  <div
                    className="h-full bg-[#D4FF00] transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / 4) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <div className="mb-8">
                <h3 className="text-lg sm:text-xl font-serif-editorial font-bold text-[#E0E5E2] mb-2">
                  {questions[currentStep].title}
                </h3>
                <p className="font-sans-editorial text-xs sm:text-sm text-white/50">
                  {questions[currentStep].subtitle}
                </p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {questions[currentStep].options.map((opt, oIdx) => (
                  <button
                    key={oIdx}
                    onClick={() => handleSelectOption(opt.value)}
                    className="p-4 sm:p-5 bg-white/[0.02] hover:bg-white/5 border border-white/10 hover:border-[#D4FF00] text-left transition-all flex items-center justify-between group cursor-pointer active:scale-98"
                  >
                    <span className="font-sans-editorial text-xs sm:text-sm font-medium text-white/80 group-hover:text-white">
                      {opt.label}
                    </span>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-[#D4FF00] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Result Screen */
            <div className="animate-fade-in">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-[#D4FF00] text-black flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white uppercase tracking-wider">
                      맞춤 진단 리포트 완료
                    </h3>
                    <p className="text-xs text-[#D4FF00]">30년 디렉터 추천 솔루션</p>
                  </div>
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1 text-xs text-white/50 hover:text-[#D4FF00] transition-colors uppercase tracking-wider font-semibold"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>다시 진단하기</span>
                </button>
              </div>

              {/* Recommendation Card */}
              <div className="p-6 bg-white/[0.03] border border-white/15 mb-6">
                <div className="text-[10px] font-mono text-[#D4FF00] uppercase tracking-widest mb-1">
                  RECOMMENDED SERVICE
                </div>
                <h4 className="text-xl sm:text-2xl font-serif-editorial font-bold text-[#E0E5E2] mb-3">
                  {recommendation.serviceName}
                </h4>
                <p className="font-sans-editorial text-xs sm:text-sm text-white/70 leading-relaxed mb-5">
                  {recommendation.analysis}
                </p>

                <div className="pt-4 border-t border-white/10">
                  <div className="text-xs font-bold text-[#D4FF00] uppercase tracking-wider mb-2.5">
                    핵심 우선 실행 플랜:
                  </div>
                  <div className="space-y-2">
                    {recommendation.actionPlan.map((plan, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2 text-xs text-white/90">
                        <Check className="w-3.5 h-3.5 text-[#D4FF00] shrink-0" />
                        <span>{plan}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button to Transfer to Contact Form */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    const note = `[진단 결과] 희망 카테고리: ${answers.category}, 단계: ${answers.stage}, 고민: ${answers.painPoint}, 일정: ${answers.timeline}`;
                    onApplyDiagnosticToInquiry(recommendation.serviceId, note);
                  }}
                  className="flex-1 py-4 px-6 text-xs uppercase tracking-wider font-bold bg-[#D4FF00] hover:bg-[#e2ff40] text-black shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <span>이 진단 결과로 무료 1:1 상담 신청하기</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
