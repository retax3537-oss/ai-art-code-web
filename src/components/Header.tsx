import React from 'react';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  onOpenRoulette: () => void;
  onOpenTasteProfile: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onNavClick,
  onOpenRoulette,
  onOpenTasteProfile,
}) => {
  return (
    <>
      {/* 1. Ultra-thin Global Nav (#000000, height 44px, 12px tracking -0.12px) */}
      <header className="w-full bg-black text-white h-[44px] border-b border-white/10">
        <div className="max-w-[980px] mx-auto px-6 h-full flex items-center justify-between gap-8 text-[12px] font-normal tracking-[-0.12px]">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-white font-semibold whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
          >
            밥고리즘
          </a>

          {/* Zone 2: Concise Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-[#f5f5f7]/85">
            <button
              type="button"
              onClick={() => onNavClick('result-stage')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              오늘의 추천
            </button>
            <button
              type="button"
              onClick={() => onNavClick('filter-section')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              속 편한 필터
            </button>
            <button
              type="button"
              onClick={() => onNavClick('catalog-grid')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              전체 메뉴
            </button>
            <button
              type="button"
              onClick={() => onNavClick('pricing')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              멤버십
            </button>
            <button
              type="button"
              onClick={() => onNavClick('credits')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Credits
            </button>
          </nav>

          {/* Zone 3: Single Compact Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenRoulette}
              className="btn-press text-[#2997ff] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              랜덤 룰렛
            </button>
          </div>
        </div>
      </header>

      {/* 2. Sticky Frosted-Glass Sub-Nav (#f5f5f7 at 80% + backdrop blur, height 52px) */}
      <div className="sticky top-0 z-40 w-full frosted-parchment h-[52px] border-b border-black/10">
        <div className="max-w-[980px] mx-auto px-6 h-full flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display text-[19px] sm:text-[21px] font-semibold tracking-[0.231px] text-[#1d1d1f] whitespace-nowrap shrink-0 cursor-pointer"
          >
            밥고리즘 스튜디오
          </button>

          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={onOpenTasteProfile}
              className="hidden sm:inline-block text-[12px] text-[#1d1d1f]/80 hover:text-[#0066cc] transition-colors whitespace-nowrap cursor-pointer"
            >
              AI 취향 분석
            </button>
            <button
              type="button"
              onClick={() => onNavClick('filter-section')}
              className="btn-press px-3.5 py-1.5 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[12px] font-normal whitespace-nowrap cursor-pointer"
            >
              맞춤 메뉴 찾기
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
