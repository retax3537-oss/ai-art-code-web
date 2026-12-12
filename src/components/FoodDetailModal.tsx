import React, { useState, useEffect } from 'react';
import {
  X,
  Heart,
  Share2,
  Check,
  Store,
  ChefHat,
  ShieldCheck,
  Utensils,
  Sparkles,
  Clock,
} from 'lucide-react';
import { FoodItem } from '../data/foodData.ts';
import { getFoodExtras } from '../data/foodExtensions.ts';
import { NutritionDonutChart } from './NutritionDonutChart.tsx';

interface FoodDetailModalProps {
  food: FoodItem | null;
  isOpen: boolean;
  onClose: () => void;
  onToggleLike: (foodId: string) => void;
  onConfirmMenu: (food: FoodItem) => void;
  isLiked: boolean;
}

export const FoodDetailModal: React.FC<FoodDetailModalProps> = ({
  food,
  isOpen,
  onClose,
  onToggleLike,
  onConfirmMenu,
  isLiked,
}) => {
  const [copied, setCopied] = useState(false);
  const [actionMode, setActionMode] = useState<'eatout' | 'recipe'>('eatout');
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [food?.id]);

  if (!isOpen || !food) return null;

  const extras = getFoodExtras(food);

  const handleShare = () => {
    navigator.clipboard.writeText(
      `[밥고리즘 추천] 오늘 메뉴는 "${food.name}" 어때요? ${food.description}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleIngredient = (ing: string) => {
    const key = `${food.id}:${ing}`;
    setCheckedIngredients((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-[18px] border border-[#e0e0e0] max-h-[92vh] flex flex-col overflow-hidden">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="상세 모달 닫기"
          className="btn-press absolute top-4 right-4 z-30 w-8 h-8 rounded-full flex items-center justify-center text-[#1d1d1f] bg-[#d2d2d7]/80 hover:bg-[#d2d2d7] backdrop-blur-md cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
          {/* High-Resolution Food Photo Header */}
          <div className="p-4 sm:p-5 bg-[#f5f5f7] border-b border-[#e0e0e0]">
            {!imgError ? (
              <img
                src={food.image}
                alt={food.name}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-[240px] sm:h-[290px] object-cover rounded-[12px] product-surface-shadow"
              />
            ) : (
              <div className="w-full h-[240px] sm:h-[290px] rounded-[12px] bg-white border border-[#e0e0e0] flex items-center justify-center p-6 text-center text-[#1d1d1f]">
                <span className="font-semibold text-[16px]">{food.name}</span>
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Title & Metadata */}
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#7a7a7a] mb-1.5">
                <span className="font-semibold text-[#0066cc]">{food.brandName}</span>
                <span aria-hidden="true">·</span>
                <span>{food.category}</span>
                <span aria-hidden="true">·</span>
                <span>{food.prepTime}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {food.spiciness === 0
                    ? '안 매움'
                    : food.spiciness === 1
                    ? '순한맛'
                    : food.spiciness === 2
                    ? '칼칼함'
                    : '화끈한 불맛'}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-[24px] sm:text-[28px] font-semibold text-[#1d1d1f] tracking-[0.196px] leading-[1.15]">
                  {food.name}
                </h3>
                <div className="text-right shrink-0">
                  <div className="text-[20px] sm:text-[22px] font-semibold text-[#1d1d1f] tabular-nums">
                    ₩{food.avgPrice.toLocaleString()}
                  </div>
                  <div className="text-[12px] text-[#7a7a7a]">{food.portionDesc}</div>
                </div>
              </div>

              <p className="text-[15px] text-[#333333] leading-[1.47] mt-3 break-keep">
                {food.description}
              </p>
            </div>

            {/* Stomach Comfort Card */}
            <div className="p-4 rounded-[12px] bg-[#f5f5f7] border border-[#e0e0e0]">
              <div className="flex items-center justify-between text-[13px] font-semibold text-[#1d1d1f] mb-1">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#0066cc]" />
                  <span>위장 · 체질 편안함 리포트</span>
                </span>
                <span className="tabular-nums text-[#0066cc]">
                  {extras.stomachProfile.comfortScore}/100
                  {extras.stomachProfile.flourFree ? ' · 밀가루 없음' : ''}
                </span>
              </div>
              <p className="text-[13px] text-[#333333] leading-[1.47]">
                {extras.stomachProfile.stomachNote}
              </p>
            </div>

            {/* Dual Mode Toggle: Eat Out Points vs 5-Min Solo Recipe */}
            <div className="rounded-[18px] border border-[#e0e0e0] bg-white overflow-hidden">
              <div className="grid grid-cols-2 p-1 bg-[#f5f5f7] border-b border-[#e0e0e0]">
                <button
                  type="button"
                  onClick={() => setActionMode('eatout')}
                  className={`btn-press py-2 px-3 rounded-full text-[13px] flex items-center justify-center gap-1.5 cursor-pointer ${
                    actionMode === 'eatout'
                      ? 'bg-[#0066cc] text-white font-semibold'
                      : 'text-[#333333] hover:text-[#1d1d1f] font-normal'
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>사먹기 · 주문 포인트</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActionMode('recipe')}
                  className={`btn-press py-2 px-3 rounded-full text-[13px] flex items-center justify-center gap-1.5 cursor-pointer ${
                    actionMode === 'recipe'
                      ? 'bg-[#0066cc] text-white font-semibold'
                      : 'text-[#333333] hover:text-[#1d1d1f] font-normal'
                  }`}
                >
                  <ChefHat className="w-3.5 h-3.5" />
                  <span>해먹기 · 5분 자취 레시피</span>
                </button>
              </div>

              <div className="p-4 sm:p-5">
                {actionMode === 'eatout' ? (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-[12px] bg-[#f5f5f7] border border-[#e0e0e0]">
                      <div className="flex items-center justify-between text-[12px] font-semibold text-[#0066cc] mb-1">
                        <span className="flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>밥고리즘 추천 이유</span>
                        </span>
                        <span className="text-[#7a7a7a] font-normal flex items-center gap-1 tabular-nums">
                          <Clock className="w-3 h-3" />
                          {food.prepTime}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#1d1d1f] leading-[1.47] break-keep">
                        {food.whyRecommended}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 text-[12px]">
                      <div className="p-3 rounded-[10px] bg-[#f5f5f7] border border-[#e0e0e0]">
                        <div className="text-[#7a7a7a] mb-0.5">구성 및 양</div>
                        <div className="font-semibold text-[#1d1d1f]">{food.portionDesc}</div>
                      </div>
                      <div className="p-3 rounded-[10px] bg-[#f5f5f7] border border-[#e0e0e0]">
                        <div className="text-[#7a7a7a] mb-0.5">열량 · 조리 유형</div>
                        <div className="font-semibold text-[#1d1d1f] tabular-nums">
                          {food.calories} kcal · {food.mealType}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-[15px] font-semibold text-[#1d1d1f]">
                        {extras.recipe5Min.title}
                      </h4>
                      <span className="text-[12px] font-semibold text-[#0066cc] tabular-nums">
                        ₩{extras.recipe5Min.savingAmount.toLocaleString()} 절약
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {extras.recipe5Min.ingredients.map((ing) => {
                        const checked = Boolean(checkedIngredients[`${food.id}:${ing}`]);
                        return (
                          <button
                            key={ing}
                            type="button"
                            onClick={() => toggleIngredient(ing)}
                            className={`btn-press px-3 py-1 rounded-full text-[12px] border flex items-center gap-1 cursor-pointer ${
                              checked
                                ? 'bg-[#0066cc] border-[#0066cc] text-white line-through'
                                : 'bg-[#f5f5f7] border-[#e0e0e0] text-[#1d1d1f]'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                            <span>{ing}</span>
                          </button>
                        );
                      })}
                    </div>

                    <ol className="space-y-2 text-[13px] text-[#333333]">
                      {extras.recipe5Min.steps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-[1.47]">
                          <span className="font-semibold text-[#0066cc] tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>

                    <div className="text-[12px] text-[#555558] bg-[#f5f5f7] p-3 rounded-[10px] border border-[#e0e0e0]">
                      <strong className="text-[#1d1d1f] font-semibold mr-1">자취 팁:</strong>
                      {extras.recipe5Min.chefTip}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Nutrition Donut Chart */}
            <NutritionDonutChart
              calories={food.calories}
              macros={food.macros}
              portionDesc={food.portionDesc}
            />

            {/* Pairing Tips */}
            <div className="p-4 rounded-[12px] bg-[#f5f5f7] border border-[#e0e0e0]">
              <div className="text-[13px] font-semibold text-[#1d1d1f] flex items-center gap-1.5 mb-1">
                <Utensils className="w-3.5 h-3.5 text-[#0066cc]" />
                <span>추천 페어링</span>
              </div>
              <p className="text-[13px] text-[#333333] leading-[1.47]">{food.pairingTips}</p>
            </div>
          </div>
        </div>

        {/* Bottom Sticky Bar */}
        <div className="p-4 sm:px-6 frosted-parchment border-t border-[#e0e0e0] flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleLike(food.id)}
              className={`btn-press px-3.5 py-2 rounded-full border text-[13px] flex items-center gap-1.5 cursor-pointer ${
                isLiked
                  ? 'bg-[#0066cc]/10 border-[#0066cc] text-[#0066cc] font-semibold'
                  : 'bg-[#fafafc] border-[#e0e0e0] text-[#333333] hover:border-[#1d1d1f]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#0066cc] text-[#0066cc]' : ''}`} />
              <span>{isLiked ? '찜 완료' : '찜하기'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="btn-press px-3.5 py-2 rounded-full bg-[#fafafc] border border-[#e0e0e0] hover:border-[#1d1d1f] text-[#333333] text-[13px] flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0066cc]" />
                  <span className="text-[#0066cc] font-semibold">복사됨</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>공유</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onConfirmMenu(food);
              onClose();
            }}
            className="btn-press px-5 py-2 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13px] font-normal flex items-center gap-1.5 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>이 메뉴로 확정</span>
          </button>
        </div>
      </div>
    </div>
  );
};
