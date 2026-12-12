import React from 'react';
import { Clock, Heart, ShieldCheck, Check } from 'lucide-react';
import { HomeCookMenu } from '../data/homeCookData.ts';

interface HomeCookGridProps {
  menus: HomeCookMenu[];
  spotlightMenuId?: number;
  selectedFridgeIngredients?: string[];
  onSelectMenu: (menu: HomeCookMenu) => void;
  onConfirmMenu: (menu: HomeCookMenu) => void;
  likedMenuIds: number[];
  onToggleLike: (menuId: number) => void;
  onResetFilters: () => void;
}

export const HomeCookGrid: React.FC<HomeCookGridProps> = ({
  menus,
  spotlightMenuId,
  selectedFridgeIngredients = [],
  onSelectMenu,
  onConfirmMenu,
  likedMenuIds,
  onToggleLike,
  onResetFilters,
}) => {
  if (menus.length === 0) {
    return (
      <section id="catalog-grid" className="bg-white py-20">
        <div className="max-w-[1440px] mx-auto px-6 text-center">
          <div className="max-w-md mx-auto bg-[#f5f5f7] rounded-[18px] p-10 border border-[#e0e0e0]">
            <h3 className="font-display text-[24px] font-semibold text-[#1d1d1f] mb-2">
              조건에 맞는 집밥 메뉴가 없습니다
            </h3>
            <p className="text-[14px] text-[#7a7a7a] mb-6">
              선택한 카테고리나 재료 검색어를 초기화해 전체 20개 냉털 레시피를 확인해보세요.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="btn-press px-[22px] py-[11px] rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] cursor-pointer"
            >
              필터 초기화
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="catalog-grid" className="scroll-mt-14 bg-white py-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-10">
          <div>
            <p className="text-[14px] font-semibold tracking-[-0.224px] text-[#7a7a7a] mb-1">
              냉털(집밥) 레시피 컬렉션
            </p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#1d1d1f]">
              집에 있는 재료로 뚝딱 만드는 한 끼
            </h2>
          </div>
          <div className="text-[14px] text-[#7a7a7a] tabular-nums">
            총 <strong className="text-[#1d1d1f] font-semibold">{menus.length}</strong>개 레시피
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {menus.map((menu) => {
            const isSpotlighted = menu.id === spotlightMenuId;
            const isLiked = likedMenuIds.includes(menu.id);
            const matchedCount =
              selectedFridgeIngredients.length > 0
                ? selectedFridgeIngredients.filter((sel) =>
                    menu.ingredients.some((ing) =>
                      ing.toLowerCase().includes(sel.toLowerCase())
                    )
                  ).length
                : 0;

            return (
              <article
                key={menu.id}
                onClick={() => {
                  onSelectMenu(menu);
                  document.getElementById('result-stage')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`rounded-[18px] bg-[#f5f5f7] p-6 flex flex-col justify-between cursor-pointer transition-colors ${
                  isSpotlighted
                    ? 'border-2 border-[#0071e3]'
                    : 'border border-[#e0e0e0] hover:border-[#86868b]'
                }`}
              >
                <div>
                  {/* Unboxed Metadata Line */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-[#555558] tabular-nums">
                      <span className="font-semibold text-[#0066cc]">{menu.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{menu.cookTime}</span>
                      </span>
                      {menu.isGentleStomach && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-0.5 font-semibold text-[#1d1d1f]">
                            <ShieldCheck className="w-3 h-3 text-[#0066cc]" />
                            <span>속 편한</span>
                          </span>
                        </>
                      )}
                      {matchedCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#0066cc]">
                            재료 {matchedCount}개 일치
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-label={isLiked ? '찜 해제' : '레시피 찜하기'}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLike(menu.id);
                      }}
                      className="btn-press w-8 h-8 rounded-full bg-white border border-[#e0e0e0] flex items-center justify-center text-[#555558] hover:text-[#0066cc] shrink-0 cursor-pointer"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#0066cc] text-[#0066cc]' : ''}`}
                      />
                    </button>
                  </div>

                  {/* Menu Title */}
                  <h3 className="font-display text-[20px] font-semibold text-[#1d1d1f] leading-snug mb-3">
                    {menu.name}
                  </h3>

                  {/* Required Basic Ingredients */}
                  <div className="mb-4">
                    <div className="text-[11px] font-semibold text-[#7a7a7a] mb-1">
                      필요한 기본 재료
                    </div>
                    <p className="text-[13px] text-[#333333] leading-[1.47]">
                      {menu.ingredients.join(' · ')}
                    </p>
                  </div>

                  {/* Detailed Recipe Summary */}
                  <div className="p-3.5 rounded-[12px] bg-white border border-[#e0e0e0] mb-4">
                    <div className="text-[11px] font-semibold text-[#7a7a7a] mb-1">
                      상세 레시피 요약
                    </div>
                    <p className="text-[13px] text-[#333333] leading-[1.55] break-keep">
                      {menu.recipe}
                    </p>
                  </div>
                </div>

                {/* Footer: Tags + Action */}
                <div className="pt-3 border-t border-[#e0e0e0] flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#7a7a7a] truncate">
                    {menu.tags.join(' ')}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onConfirmMenu(menu);
                    }}
                    className="btn-press px-3.5 py-1.5 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[12px] font-normal flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <Check className="w-3 h-3" />
                    <span>선택</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
