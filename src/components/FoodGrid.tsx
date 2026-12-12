import React from 'react';
import { FoodItem } from '../data/foodData.ts';
import { FoodCard } from './FoodCard.tsx';

interface FoodGridProps {
  foods: FoodItem[];
  spotlightFoodId?: string;
  onSelectFood: (food: FoodItem) => void;
  onFocusInStage: (food: FoodItem) => void;
  onToggleLike: (foodId: string) => void;
  likedFoodIds: string[];
  onResetFilters: () => void;
}

export const FoodGrid: React.FC<FoodGridProps> = ({
  foods,
  spotlightFoodId,
  onSelectFood,
  onFocusInStage,
  onToggleLike,
  likedFoodIds,
  onResetFilters,
}) => {
  if (foods.length === 0) {
    return (
      <section id="catalog-grid" className="bg-white py-20">
        <div className="max-w-[1440px] mx-auto px-6 text-center">
          <div className="max-w-md mx-auto bg-[#f5f5f7] rounded-[18px] p-10 border border-[#e0e0e0]">
            <h3 className="font-display text-[24px] font-semibold text-[#1d1d1f] mb-2">
              조건에 맞는 메뉴가 없습니다
            </h3>
            <p className="text-[14px] text-[#7a7a7a] mb-6">
              선택한 체질 배제 조건이나 검색어를 조정해 다시 확인해 보세요.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="btn-press px-[22px] py-[11px] rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] cursor-pointer"
            >
              모든 필터 초기화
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
              큐레이션 메뉴 갤러리
            </p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#1d1d1f]">
              조건에 맞는 전체 브랜드 메뉴
            </h2>
          </div>
          <div className="text-[14px] text-[#7a7a7a] tabular-nums">
            총 <strong className="text-[#1d1d1f] font-semibold">{foods.length}</strong>개 메뉴
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {foods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              onSelectFood={onSelectFood}
              onFocusInStage={onFocusInStage}
              onToggleLike={onToggleLike}
              isLiked={likedFoodIds.includes(food.id)}
              isSpotlighted={food.id === spotlightFoodId}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
