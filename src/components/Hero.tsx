import React from 'react';
import { ChevronRight, Store, ChefHat } from 'lucide-react';
import { LIVE_TICKER_ITEMS } from '../data/foodExtensions.ts';

export type DiningMode = 'eatout' | 'homecook';

interface HeroProps {
  diningMode: DiningMode;
  onChangeDiningMode: (mode: DiningMode, scrollToFilter?: boolean) => void;
  onStartRecommend: () => void;
  onActivateStomachMode: () => void;
  onOpenRoulette: () => void;
  onOpenTasteProfile: () => void;
  onJumpToStage: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  diningMode,
  onChangeDiningMode,
  onStartRecommend,
  onActivateStomachMode,
  onOpenRoulette,
  onOpenTasteProfile,
  onJumpToStage,
}) => {
  return (
    <section id="top" className="bg-white text-[#1d1d1f]">
      {/* Subtle Parchment Live Ticker Strip */}
      <div className="bg-[#f5f5f7] border-b border-[#e0e0e0] py-2 overflow-hidden">
        <div className="ticker-track flex items-center gap-10 text-[12px] tracking-[-0.12px] text-[#333333]">
          {[...LIVE_TICKER_ITEMS, ...LIVE_TICKER_ITEMS].map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={onJumpToStage}
              className="flex items-center gap-2 whitespace-nowrap hover:text-[#0066cc] transition-colors cursor-pointer"
            >
              <span className="font-semibold text-[#1d1d1f]">{item.label}</span>
              <span aria-hidden="true" className="text-[#7a7a7a]">·</span>
              <span className="text-[#0066cc]">{item.menu}</span>
              <span aria-hidden="true" className="text-[#7a7a7a]">·</span>
              <span className="text-[#7a7a7a] tabular-nums">{item.meta}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Centered Apple Gallery Hero Tile */}
      <div className="max-w-[980px] mx-auto px-6 pt-14 pb-20 sm:pt-18 sm:pb-24 text-center">
        <p className="font-display text-[17px] sm:text-[21px] font-semibold leading-[1.19] tracking-[0.231px] text-[#1d1d1f] mb-3">
          밥고리즘 큐레이션
        </p>

        <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.07] tracking-[-0.28px] text-[#1d1d1f] mb-4 text-balance">
          오늘 뭐 먹지?
          <br />
          고민 없이 만나는 완벽한 한 끼.
        </h1>

        <p className="font-display text-[20px] sm:text-[26px] font-normal leading-[1.24] tracking-[0.196px] text-[#333333] max-w-2xl mx-auto mb-7 text-balance">
          외식·배달 브랜드 추천부터 냉장고 재료로 10분 만에 완성하는 냉털 집밥 레시피까지 한 번에 고르세요.
        </p>

        {/* Primary Mode Segmented Switcher on Main Screen */}
        <div className="flex justify-center mb-7">
          <div
            role="tablist"
            aria-label="식사 방식 선택"
            className="inline-flex items-center p-1 bg-[#f5f5f7] border border-[#e0e0e0] rounded-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={diningMode === 'eatout'}
              onClick={() => onChangeDiningMode('eatout', false)}
              className={`btn-press px-5 py-2.5 rounded-full text-[14px] flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                diningMode === 'eatout'
                  ? 'bg-[#0066cc] text-white font-semibold'
                  : 'text-[#333333] hover:text-[#1d1d1f] font-normal'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>사먹기 (외식/배달)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={diningMode === 'homecook'}
              onClick={() => onChangeDiningMode('homecook', true)}
              className={`btn-press px-5 py-2.5 rounded-full text-[14px] flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                diningMode === 'homecook'
                  ? 'bg-[#0066cc] text-white font-semibold'
                  : 'text-[#333333] hover:text-[#1d1d1f] font-normal'
              }`}
            >
              <ChefHat className="w-4 h-4" />
              <span>해먹기 (냉털 집밥)</span>
            </button>
          </div>
        </div>

        {/* Primary & Secondary Action Blue Pill CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
          <button
            type="button"
            onClick={onStartRecommend}
            className="btn-press px-[22px] py-[11px] rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[17px] font-normal leading-[1.47] tracking-[-0.374px] cursor-pointer whitespace-nowrap"
          >
            {diningMode === 'homecook' ? '냉털 집밥 찾기' : '맞춤 메뉴 찾기'}
          </button>

          <button
            type="button"
            onClick={onActivateStomachMode}
            className="btn-press px-[22px] py-[11px] rounded-full bg-white text-[#0066cc] border border-[#0066cc] hover:bg-[#f5f5f7] text-[17px] font-normal leading-[1.47] tracking-[-0.374px] cursor-pointer whitespace-nowrap"
          >
            속 편한 식단 보기
          </button>
        </div>

        {/* Quiet Text Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-[17px] text-[#0066cc] mb-14">
          <button
            type="button"
            onClick={onJumpToStage}
            className="inline-flex items-center gap-0.5 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            <span>{diningMode === 'homecook' ? '추천 레시피 보기' : '오늘의 추천 메뉴 보기'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenRoulette}
            className="inline-flex items-center gap-0.5 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            <span>운명의 룰렛 돌리기</span>
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenTasteProfile}
            className="inline-flex items-center gap-0.5 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            <span>AI 취향 분석</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Photography-First Dish Showcase with ONLY the signature product drop-shadow */}
        <div className="max-w-4xl mx-auto">
          <img
            src={`${import.meta.env.BASE_URL}src/assets/images/hero_korean_feast_1794209564929.jpg`}
            alt="김치찌개, 비빔밥, 해물파전이 어우러진 정갈한 한식 한 상"
            referrerPolicy="no-referrer"
            className="w-full h-[260px] sm:h-[420px] object-cover product-surface-shadow"
          />
          <div className="mt-8 grid grid-cols-3 gap-6 max-w-2xl mx-auto text-center">
            <div>
              <div className="font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.374px] text-[#1d1d1f] tabular-nums">
                50
              </div>
              <div className="text-[14px] text-[#7a7a7a] tracking-[-0.224px]">
                실제 브랜드 메뉴
              </div>
            </div>
            <div>
              <div className="font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.374px] text-[#1d1d1f] tabular-nums">
                20
              </div>
              <div className="text-[14px] text-[#7a7a7a] tracking-[-0.224px]">
                냉털 초간단 레시피
              </div>
            </div>
            <div>
              <div className="font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.374px] text-[#1d1d1f] tabular-nums">
                10s
              </div>
              <div className="text-[14px] text-[#7a7a7a] tracking-[-0.224px]">
                결정 장애 탈출 타이머
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
