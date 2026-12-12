import React, { useState } from 'react';
import { Heart, ChevronRight } from 'lucide-react';
import { FoodItem } from '../data/foodData.ts';
import { getFoodExtras } from '../data/foodExtensions.ts';

interface FoodCardProps {
  food: FoodItem;
  onSelectFood: (food: FoodItem) => void;
  onFocusInStage: (food: FoodItem) => void;
  onToggleLike: (foodId: string) => void;
  isLiked: boolean;
  isSpotlighted: boolean;
}

export const FoodCard: React.FC<FoodCardProps> = ({
  food,
  onSelectFood,
  onFocusInStage,
  onToggleLike,
  isLiked,
  isSpotlighted,
}) => {
  const [imgError, setImgError] = useState(false);
  const extras = getFoodExtras(food);

  return (
    <article
      className={`bg-white rounded-[18px] p-6 flex flex-col justify-between transition-colors ${
        isSpotlighted
          ? 'border-2 border-[#0071e3]'
          : 'border border-[#e0e0e0] hover:border-[#1d1d1f]/40'
      }`}
    >
      <div>
        {/* Product Image: 8px inner radius, signature single drop-shadow, zero chrome overlays */}
        <div
          onClick={() => onSelectFood(food)}
          className="relative aspect-[4/3] w-full mb-5 cursor-pointer group"
        >
          {!imgError ? (
            <img
              src={food.image}
              alt={food.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover rounded-[8px] product-surface-shadow transition-transform duration-300 group-hover:scale-[1.015]"
            />
          ) : (
            <div className="w-full h-full rounded-[8px] bg-[#f5f5f7] flex items-center justify-center text-[#1d1d1f] p-4 text-center">
              <span className="font-semibold text-[14px]">{food.name}</span>
            </div>
          )}

          {/* Circular Translucent Control Chip (Apple 44px touch target on photo) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleLike(food.id);
            }}
            aria-label={isLiked ? '찜 해제' : '찜하기'}
            className="btn-press absolute top-2.5 right-2.5 w-[38px] h-[38px] rounded-full flex items-center justify-center cursor-pointer text-[#1d1d1f]"
            style={{ backgroundColor: 'rgba(210, 210, 215, 0.72)' }}
          >
            <Heart
              className={`w-4 h-4 ${
                isLiked ? 'fill-[#0066cc] text-[#0066cc]' : 'text-[#1d1d1f]'
              }`}
            />
          </button>
        </div>

        {/* Clean Unboxed Metadata */}
        <div className="text-[12px] tracking-[-0.12px] text-[#7a7a7a] mb-1.5 flex items-center gap-1.5 flex-wrap">
          <span className="font-semibold text-[#1d1d1f]">{food.brandName}</span>
          <span aria-hidden="true">·</span>
          <span>{food.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{food.calories} kcal</span>
        </div>

        {/* Title (17px body-strong weight 600) */}
        <h3
          onClick={() => onSelectFood(food)}
          className="text-[17px] font-semibold leading-[1.24] tracking-[-0.374px] text-[#1d1d1f] mb-2 hover:text-[#0066cc] transition-colors cursor-pointer"
        >
          {food.name}
        </h3>

        <p className="text-[14px] leading-[1.43] tracking-[-0.224px] text-[#333333] line-clamp-2 mb-3">
          {food.description}
        </p>

        <div className="text-[12px] text-[#7a7a7a] mb-4">
          {extras.stomachProfile.isStomachFriendly
            ? `속 편한 식단 ${extras.stomachProfile.comfortScore}점${
                extras.stomachProfile.flourFree ? ' · 밀가루 없음' : ''
              }`
            : `5분 자취 레시피 시 약 ₩${extras.recipe5Min.savingAmount.toLocaleString()} 절약`}
        </div>
      </div>

      {/* Store Utility Footer: Price + Action Blue Link + Pearl Capsule */}
      <div className="pt-4 border-t border-[#f0f0f0]">
        <div className="flex items-baseline justify-between mb-4">
          <span className="text-[12px] text-[#7a7a7a] truncate max-w-[60%]">
            {food.portionDesc}
          </span>
          <span className="text-[17px] font-semibold text-[#1d1d1f] tabular-nums tracking-[-0.374px]">
            ₩{food.avgPrice.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              onFocusInStage(food);
              onSelectFood(food);
            }}
            className="text-[14px] text-[#0066cc] hover:underline underline-offset-4 inline-flex items-center gap-0.5 cursor-pointer whitespace-nowrap"
          >
            <span>상세 · 레시피 보기</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              onFocusInStage(food);
              const el = document.getElementById('result-stage');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-press px-[14px] py-[7px] rounded-[11px] bg-[#fafafc] border-[3px] border-[#f0f0f0] text-[14px] text-[#333333] hover:text-[#0066cc] cursor-pointer whitespace-nowrap"
          >
            스테이지로 보기
          </button>
        </div>
      </div>
    </article>
  );
};
