import React, { useState } from 'react';
import { Check, X, ChevronRight } from 'lucide-react';

interface PricingSectionProps {
  currentPlan: 'basic' | 'pro';
  onUpgradeToPro: () => void;
  onActivateBasic: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  currentPlan,
  onUpgradeToPro,
  onActivateBasic,
}) => {
  const [isYearly, setIsYearly] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const handleProClick = () => {
    if (currentPlan === 'pro') return;
    setShowCheckoutModal(true);
  };

  const handleConfirmSubscription = () => {
    onUpgradeToPro();
    setCheckoutSuccess(true);
    setTimeout(() => {
      setCheckoutSuccess(false);
      setShowCheckoutModal(false);
    }, 1400);
  };

  return (
    <section id="pricing" className="bg-[#2a2a2c] text-white py-20 border-t border-white/10">
      <div className="max-w-[980px] mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[14px] font-semibold text-[#2997ff] mb-2">
            멤버십 플랜
          </p>
          <h2 className="font-display text-[32px] sm:text-[44px] font-semibold leading-[1.09] tracking-[-0.005em] text-white mb-4 text-balance">
            더 스마트한 식단 관리가 필요하다면.
          </h2>
          <p className="text-[17px] text-[#cccccc] max-w-[600px] mx-auto leading-[1.47] tracking-[-0.374px]">
            속 편한 필터, 영양 성분 차트, 5분 자취 레시피 등 핵심 추천 기능은 무료로 제공됩니다.
            현재 이용 중:{' '}
            <strong className="text-white font-semibold">
              {currentPlan === 'pro' ? 'Pro 미식가 플랜' : 'Basic 무료 플랜'}
            </strong>
          </p>
        </div>

        {/* Segmented Billing Cycle Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center p-1 bg-[#1d1d1f] border border-white/15 rounded-full">
            <button
              type="button"
              onClick={() => setIsYearly(false)}
              className={`btn-press px-5 py-2 rounded-full text-[14px] cursor-pointer ${
                !isYearly
                  ? 'bg-[#0066cc] text-white font-semibold'
                  : 'text-[#cccccc] hover:text-white font-normal'
              }`}
            >
              월간 결제
            </button>
            <button
              type="button"
              onClick={() => setIsYearly(true)}
              className={`btn-press px-5 py-2 rounded-full text-[14px] cursor-pointer ${
                isYearly
                  ? 'bg-[#0066cc] text-white font-semibold'
                  : 'text-[#cccccc] hover:text-white font-normal'
              }`}
            >
              연간 결제 · 20% 할인
            </button>
          </div>
        </div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Basic Plan */}
          <div className="bg-[#1d1d1f] rounded-[18px] p-8 sm:p-9 border border-white/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display text-[28px] font-semibold tracking-[0.196px] text-white">
                  Basic
                </h3>
                {currentPlan === 'basic' && (
                  <span className="text-[12px] font-semibold text-[#2997ff]">현재 이용 중</span>
                )}
              </div>
              <p className="text-[14px] text-[#cccccc] leading-[1.47] mb-6">
                매일 점심·저녁 메뉴를 고민하는 직장인과 자취생을 위한 무료 플랜
              </p>
              <div className="flex items-baseline text-[40px] font-semibold tracking-[-0.28px] text-white tabular-nums mb-8">
                ₩0
                <span className="ml-2 text-[14px] font-normal text-[#cccccc]">
                  / 평생 무료
                </span>
              </div>

              <ul className="space-y-3.5 mb-8 text-[14px] text-[#e5e5e7]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2997ff] shrink-0 mt-0.5" />
                  <span>위장·체질 맞춤 속 편한 식단 필터링</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2997ff] shrink-0 mt-0.5" />
                  <span>칼로리 & 탄단지 영양 도넛 차트 분석</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2997ff] shrink-0 mt-0.5" />
                  <span>사먹기 · 5분 자취 레시피 듀얼 모드</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2997ff] shrink-0 mt-0.5" />
                  <span>랜덤 룰렛 가챠 & 10초 결정 타이머</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={onActivateBasic}
              className="btn-press w-full py-3 rounded-full text-[15px] font-normal text-white bg-transparent border border-white/30 hover:border-white cursor-pointer"
            >
              {currentPlan === 'basic' ? '현재 이용 중 (무료)' : 'Basic으로 전환'}
            </button>
          </div>

          {/* Pro Plan */}
          <div className="bg-white text-[#1d1d1f] rounded-[18px] p-8 sm:p-9 border border-[#e0e0e0] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display text-[28px] font-semibold tracking-[0.196px] text-[#1d1d1f]">
                  Pro
                </h3>
                <span className="text-[12px] font-semibold text-[#0066cc]">추천 플랜</span>
              </div>
              <p className="text-[14px] text-[#555558] leading-[1.47] mb-6">
                개인 위장 컨디션 기록과 무제한 맞춤 식단 리포트를 제공하는 플랜
              </p>
              <div className="flex items-baseline text-[40px] font-semibold tracking-[-0.28px] text-[#1d1d1f] tabular-nums mb-8">
                {isYearly ? '₩49,000' : '₩4,900'}
                <span className="ml-2 text-[14px] font-normal text-[#7a7a7a]">
                  {isYearly ? '/ 년' : '/ 월'}
                </span>
              </div>

              <ul className="space-y-3.5 mb-8 text-[14px] text-[#333333]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                  <span>Basic의 모든 기능 무제한 이용</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                  <span>주간 위장 컨디션 & 탄단지 밸런스 리포트</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                  <span>냉장고 재료 기반 AI 자취 레시피 커스텀</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                  <span>추천 지연 없는 고속 프로파일 엔진</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={handleProClick}
              className="btn-press w-full py-3 rounded-full text-[15px] font-normal text-white bg-[#0066cc] hover:bg-[#0071e3] flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>
                {currentPlan === 'pro' ? 'Pro 멤버십 이용 중' : 'Pro 7일 무료 체험 시작'}
              </span>
              {currentPlan !== 'pro' && <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white text-[#1d1d1f] rounded-[18px] p-6 sm:p-7 border border-[#e0e0e0]">
            <button
              type="button"
              onClick={() => setShowCheckoutModal(false)}
              aria-label="결제 창 닫기"
              className="btn-press absolute top-4 right-4 p-2 rounded-full text-[#7a7a7a] hover:text-[#1d1d1f] bg-[#f5f5f7] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-display text-[22px] font-semibold tracking-[-0.1px] text-[#1d1d1f] mb-1">
              밥고리즘 Pro 7일 무료 체험
            </h3>
            <p className="text-[13px] text-[#7a7a7a] mb-5">
              체험 기간 내 언제든 클릭 한 번으로 해지할 수 있습니다.
            </p>

            <div className="bg-[#f5f5f7] rounded-[12px] p-4 border border-[#e0e0e0] text-[13px] text-[#333333] space-y-2.5 mb-5">
              <div className="flex justify-between">
                <span>선택한 주기</span>
                <strong className="font-semibold text-[#1d1d1f]">
                  {isYearly ? '연간 결제 (20% 할인)' : '월간 결제'}
                </strong>
              </div>
              <div className="flex justify-between">
                <span>오늘 결제 금액</span>
                <strong className="font-semibold text-[#0066cc] tabular-nums">₩0</strong>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-[#e0e0e0]">
                <span>7일 후 갱신 금액</span>
                <span className="tabular-nums">
                  {isYearly ? '₩49,000 / 년' : '₩4,900 / 월'}
                </span>
              </div>
            </div>

            {checkoutSuccess ? (
              <div className="py-3 text-center text-[14px] font-semibold text-[#0066cc] bg-[#f5f5f7] rounded-full border border-[#0066cc]/30">
                Pro 멤버십이 활성화되었습니다.
              </div>
            ) : (
              <button
                type="button"
                onClick={handleConfirmSubscription}
                className="btn-press w-full py-3 bg-[#0066cc] hover:bg-[#0071e3] text-white font-normal text-[15px] rounded-full cursor-pointer"
              >
                무료 체험 시작하기
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
