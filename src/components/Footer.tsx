import React from 'react';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
  onOpenRoulette: () => void;
  onOpenTasteProfile: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavClick,
  onOpenRoulette,
  onOpenTasteProfile,
}) => {
  return (
    <footer className="bg-[#f5f5f7] text-[#333333] py-16 border-t border-[#e0e0e0]">
      <div className="max-w-[980px] mx-auto px-6">
        {/* Fine-print Editorial Context */}
        <div className="pb-6 mb-8 border-b border-[#e0e0e0] text-[12px] leading-[1.33] text-[#7a7a7a] space-y-2">
          <p>
            1. 밥고리즘(Bob-gorithm)의 위장·체질 편안함 지수는 메뉴별 맵기, 밀가루 함유 여부, 조리 방식 및 자극도를 기준으로 산출된 참고 지표입니다.
          </p>
          <p>
            2. 영양 성분(칼로리 및 탄수화물·단백질·지방 비율)은 각 브랜드 표준 1인분 기준이며 매장 조리 환경에 따라 차이가 있을 수 있습니다.
          </p>
        </div>

        {/* Multi-column Dense Navigation Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pb-10 border-b border-[#e0e0e0]">
          <div>
            <h4 className="text-[14px] font-semibold leading-[1.16] text-[#1d1d1f] mb-3">
              탐색 및 추천
            </h4>
            <ul className="text-[13px] leading-[2.41] text-[#333333]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavClick('filter-section')}
                  className="hover:underline underline-offset-2 cursor-pointer"
                >
                  속 편한 식단 필터
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavClick('result-stage')}
                  className="hover:underline underline-offset-2 cursor-pointer"
                >
                  오늘의 추천 메뉴
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavClick('catalog-grid')}
                  className="hover:underline underline-offset-2 cursor-pointer"
                >
                  전체 50개 브랜드 메뉴
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-semibold leading-[1.16] text-[#1d1d1f] mb-3">
              스마트 도구
            </h4>
            <ul className="text-[13px] leading-[2.41] text-[#333333]">
              <li>
                <button
                  type="button"
                  onClick={onOpenRoulette}
                  className="hover:underline underline-offset-2 cursor-pointer"
                >
                  정밀 랜덤 룰렛
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTasteProfile}
                  className="hover:underline underline-offset-2 cursor-pointer"
                >
                  AI 미식 취향 분석
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavClick('catalog-grid')}
                  className="hover:underline underline-offset-2 cursor-pointer"
                >
                  냉털 집밥 레시피 20종
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-semibold leading-[1.16] text-[#1d1d1f] mb-3">
              듀얼 식사 모드
            </h4>
            <ul className="text-[13px] leading-[2.41] text-[#333333]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavClick('result-stage')}
                  className="hover:underline underline-offset-2 cursor-pointer"
                >
                  사먹기 · 배달/외식 추천
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavClick('result-stage')}
                  className="hover:underline underline-offset-2 cursor-pointer"
                >
                  해먹기 · 5분 자취 레시피
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavClick('result-stage')}
                  className="hover:underline underline-offset-2 cursor-pointer"
                >
                  10초 결정 타이머
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-semibold leading-[1.16] text-[#1d1d1f] mb-3">
              정보 · Credits
            </h4>
            <ul className="text-[13px] leading-[2.41] text-[#333333]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavClick('credits')}
                  className="hover:underline underline-offset-2 cursor-pointer"
                >
                  Credits · 출처 안내
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavClick('pricing')}
                  className="hover:underline underline-offset-2 cursor-pointer"
                >
                  멤버십 플랜 안내
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] leading-[1.33] text-[#7a7a7a]">
          <span>
            밥고리즘(Bob-gorithm) · 식사는 오늘 하루를 지탱하는 가장 확실한 휴식입니다.
          </span>
          <span>
            Copyright &copy; 2026 밥고리즘 (Bob-gorithm). All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};
