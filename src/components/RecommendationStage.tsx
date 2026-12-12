import React, { useState, useEffect } from 'react';
import {
  ChefHat,
  Store,
  Check,
  Clock,
  ShieldCheck,
  ChevronRight,
  Shuffle,
  Timer,
  Pause,
  Play,
  Heart,
  Utensils,
  Sparkles,
} from 'lucide-react';
import { FoodItem } from '../data/foodData.ts';
import { getFoodExtras } from '../data/foodExtensions.ts';

interface RecommendationStageProps {
  food: FoodItem | null;
  totalCount: number;
  onOpenDetailModal: (food: FoodItem) => void;
  onShuffleSpotlight: () => void;
  onToggleLike: (foodId: string) => void;
  isLiked: boolean;
  onConfirmChoice: (food: FoodItem) => void;
  isConfirmed: boolean;
  countdownSeconds: number;
  timerPaused: boolean;
  onToggleTimerPause: () => void;
}

export const RecommendationStage: React.FC<RecommendationStageProps> = ({
  food,
  totalCount,
  onOpenDetailModal,
  onShuffleSpotlight,
  onToggleLike,
  isLiked,
  onConfirmChoice,
  isConfirmed,
  countdownSeconds,
  timerPaused,
  onToggleTimerPause,
}) => {
  const [actionMode, setActionMode] = useState<'eatout' | 'recipe'>('eatout');
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [food?.id]);

  if (!food) return null;

  const extras = getFoodExtras(food);

  const toggleIngredient = (ing: string) => {
    const key = `${food.id}:${ing}`;
    setCheckedIngredients((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <section
      id="result-stage"
      className="scroll-mt-14 bg-[#272729] text-white py-20"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Centered Apple Tile Header */}
        <div className="text-center mb-12">
          <p className="text-[14px] font-semibold tracking-[-0.224px] text-[#cccccc] mb-2">
            오늘의 추천 스테이지 · 사먹기 & 자취 레시피 듀얼 모드
          </p>
          <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] tracking-[0] text-white mb-3 text-balance">
            {food.name}
          </h2>
          <p className="font-display text-[19px] sm:text-[24px] font-normal leading-[1.2] text-[#cccccc] max-w-2xl mx-auto mb-6">
            {food.brandName} · {food.portionDesc} ·{' '}
            <span className="text-white tabular-nums">₩{food.avgPrice.toLocaleString()}</span>
          </p>

          {/* Timer & Shuffle Utility Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1d1d1f] border border-white/10 text-[12px] text-[#cccccc]">
              <Timer className="w-3.5 h-3.5 text-[#2997ff]" />
              <span>
                {isConfirmed ? (
                  <strong className="text-white font-semibold">오늘의 메뉴 확정 완료</strong>
                ) : (
                  <>
                    고민 타이머{' '}
                    <strong className="text-white font-semibold tabular-nums">
                      00:{String(Math.max(0, countdownSeconds)).padStart(2, '0')}
                    </strong>
                  </>
                )}
              </span>
              {!isConfirmed && (
                <button
                  type="button"
                  onClick={onToggleTimerPause}
                  aria-label={timerPaused ? '타이머 재개' : '타이머 일시정지'}
                  className="text-[#2997ff] hover:text-white cursor-pointer ml-1"
                >
                  {timerPaused ? (
                    <Play className="w-3 h-3" />
                  ) : (
                    <Pause className="w-3 h-3" />
                  )}
                </button>
              )}
            </div>

            {totalCount > 1 && (
              <button
                type="button"
                onClick={onShuffleSpotlight}
                className="btn-press inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1d1d1f] border border-white/10 hover:border-white/25 text-[12px] text-[#2997ff] cursor-pointer whitespace-nowrap"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>다른 추천 메뉴 보기</span>
              </button>
            )}
          </div>
        </div>

        {/* Asymmetric 2-Column Gallery Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: High-Resolution Product Dish Photo */}
          <div className="lg:col-span-6 space-y-4">
            <div
              onClick={() => onOpenDetailModal(food)}
              className="relative aspect-[4/3] w-full rounded-[18px] overflow-hidden cursor-pointer group bg-[#1d1d1f] border border-white/10"
            >
              {!imgError ? (
                <img
                  src={food.image}
                  alt={food.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover product-surface-shadow transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center text-[#cccccc]">
                  <span className="font-semibold text-[16px]">{food.name}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between px-1 text-[14px] tracking-[-0.224px] text-[#cccccc]">
              <span className="tabular-nums">
                {food.category} · {food.calories} kcal · {food.prepTime}
              </span>
              <button
                type="button"
                onClick={() => onOpenDetailModal(food)}
                className="text-[#2997ff] hover:underline underline-offset-4 inline-flex items-center gap-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>영양 도넛 차트 보기</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Editorial Copy, Stomach Guide & Dual Mode Switcher */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[17px] font-normal leading-[1.47] tracking-[-0.374px] text-[#cccccc] break-keep">
              {food.description}
            </p>

            {/* Stomach Comfort Advisory */}
            <div className="p-5 rounded-[18px] bg-[#1d1d1f] border border-white/10">
              <div className="flex items-center justify-between text-[14px] font-semibold text-white mb-1.5">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#2997ff]" />
                  <span>위장 · 체질 편안함 리포트</span>
                </span>
                <span className="text-[#2997ff] tabular-nums">
                  {extras.stomachProfile.comfortScore}/100
                  {extras.stomachProfile.flourFree ? ' · 밀가루 없음' : ''}
                </span>
              </div>
              <p className="text-[14px] leading-[1.43] tracking-[-0.224px] text-[#cccccc]">
                {extras.stomachProfile.stomachNote}
              </p>
            </div>

            {/* Dual Mode Configurator: [사먹기 · 배달/주문 포인트] vs [해먹기 · 5분 자취 레시피] */}
            <div className="rounded-[18px] border border-white/10 bg-[#1d1d1f] overflow-hidden">
              <div className="grid grid-cols-2 p-1.5 bg-[#252527] border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setActionMode('eatout')}
                  className={`btn-press py-2 px-3 rounded-full text-[14px] font-normal flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    actionMode === 'eatout'
                      ? 'bg-[#0066cc] text-white font-semibold'
                      : 'text-[#cccccc] hover:text-white'
                  }`}
                >
                  <Store className="w-4 h-4" />
                  <span>사먹기 · 주문 포인트</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActionMode('recipe')}
                  className={`btn-press py-2 px-3 rounded-full text-[14px] font-normal flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    actionMode === 'recipe'
                      ? 'bg-[#0066cc] text-white font-semibold'
                      : 'text-[#cccccc] hover:text-white'
                  }`}
                >
                  <ChefHat className="w-4 h-4" />
                  <span>해먹기 · 5분 레시피</span>
                </button>
              </div>

              <div className="p-5">
                {actionMode === 'eatout' ? (
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between text-[12px] text-[#cccccc]">
                      <span>{food.brandName} 추천 포인트</span>
                      <span className="flex items-center gap-1 tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-[#2997ff]" />
                        <span>{food.prepTime}</span>
                      </span>
                    </div>

                    <div className="p-3.5 rounded-[11px] bg-[#272729] border border-white/10 space-y-1.5">
                      <div className="text-[12px] font-semibold text-[#2997ff] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>오늘 이 메뉴를 추천하는 이유</span>
                      </div>
                      <p className="text-[14px] leading-[1.45] text-white break-keep">
                        {food.whyRecommended}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-[11px] bg-[#272729] border border-white/10 space-y-1.5">
                      <div className="text-[12px] font-semibold text-[#cccccc] flex items-center gap-1.5">
                        <Utensils className="w-3.5 h-3.5 text-[#2997ff]" />
                        <span>주문 꿀조합 & 사이드 페어링</span>
                      </div>
                      <p className="text-[13px] leading-[1.45] text-[#cccccc]">
                        {food.pairingTips}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenDetailModal(food)}
                      className="text-[14px] text-[#2997ff] hover:underline underline-offset-4 inline-flex items-center gap-1 cursor-pointer pt-0.5"
                    >
                      <span>칼로리 · 탄단지 영양 성분 자세히 보기</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[12px] text-[#2997ff]">
                          초간단 자취 레시피 · {extras.recipe5Min.cookTime} 완성
                        </div>
                        <h4 className="text-[17px] font-semibold text-white mt-0.5">
                          {extras.recipe5Min.title}
                        </h4>
                      </div>
                      <span className="text-[12px] font-semibold text-white bg-[#272729] border border-white/15 px-3 py-1 rounded-full tabular-nums">
                        약 ₩{extras.recipe5Min.savingAmount.toLocaleString()} 절약
                      </span>
                    </div>

                    {/* Interactive Ingredients */}
                    <div>
                      <div className="text-[12px] text-[#cccccc] mb-2">
                        준비 재료 체크 (보유 재료를 눌러 체크하세요)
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
                                  : 'bg-[#272729] border-white/15 text-[#cccccc] hover:border-white/40'
                              }`}
                            >
                              {checked && <Check className="w-3 h-3" />}
                              <span>{ing}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <ol className="space-y-2 text-[14px] leading-[1.43] text-[#cccccc]">
                      {extras.recipe5Min.steps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-[#2997ff] font-semibold tabular-nums shrink-0">
                            0{idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>

                    <div className="text-[12px] text-[#cccccc] bg-[#272729] p-3 rounded-[11px] border border-white/10">
                      <strong className="text-white mr-1">자취 꿀팁:</strong>
                      {extras.recipe5Min.chefTip}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action Blue Pill CTA + Secondary Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onToggleLike(food.id)}
                  className={`btn-press px-4 py-2 rounded-full border text-[14px] flex items-center gap-1.5 cursor-pointer ${
                    isLiked
                      ? 'bg-[#0066cc] border-[#0066cc] text-white'
                      : 'bg-transparent border-white/25 text-white hover:border-white/50'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{isLiked ? '찜 완료' : '찜하기'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenDetailModal(food)}
                  className="text-[14px] text-[#2997ff] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  상세 영양 분석
                </button>
              </div>

              <button
                type="button"
                onClick={() => onConfirmChoice(food)}
                className="btn-press px-[22px] py-[11px] rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[17px] font-normal flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Check className="w-4 h-4" />
                <span>{isConfirmed ? '오늘 메뉴 확정됨' : '이 메뉴로 확정'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
