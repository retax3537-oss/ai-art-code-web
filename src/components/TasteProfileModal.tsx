import React, { useState } from 'react';
import { X, Sparkles, Sliders, CheckCircle2, ChevronRight, Utensils } from 'lucide-react';
import { FOOD_DATABASE, FoodItem } from '../data/foodData.ts';

interface TasteProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFood: (food: FoodItem) => void;
}

interface TastePreferences {
  spiciness: number;
  soupPreference: number;
  savoryLevel: number;
  sweetness: number;
}

export const TasteProfileModal: React.FC<TasteProfileModalProps> = ({
  isOpen,
  onClose,
  onSelectFood,
}) => {
  const [preferences, setPreferences] = useState<TastePreferences>(() => {
    const saved = localStorage.getItem('bobgorithm_taste_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // default
      }
    }
    return {
      spiciness: 65,
      soupPreference: 70,
      savoryLevel: 85,
      sweetness: 30,
    };
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const rankedDishes = React.useMemo(() => {
    return [...FOOD_DATABASE]
      .map((food) => {
        const spicyDiff = Math.abs(food.tasteProfile.spicy - preferences.spiciness);
        const soupDiff = Math.abs(food.tasteProfile.soup - preferences.soupPreference);
        const savoryDiff = Math.abs(food.tasteProfile.savory - preferences.savoryLevel);
        const sweetDiff = Math.abs(food.tasteProfile.sweet - preferences.sweetness);

        const totalDiff = (spicyDiff + soupDiff + savoryDiff + sweetDiff) / 4;
        const matchScore = Math.max(70, Math.min(99, Math.round(100 - totalDiff * 0.4)));

        return {
          food,
          matchScore,
        };
      })
      .sort((a, b) => b.matchScore - a.matchScore);
  }, [preferences]);

  const topMatch = rankedDishes[0];

  const handleSaveProfile = () => {
    localStorage.setItem('bobgorithm_taste_profile', JSON.stringify(preferences));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/55 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="min-h-full flex items-center justify-center p-4">
        <div className="relative w-full max-w-2xl bg-white rounded-[18px] border border-[#e0e0e0] max-h-[92vh] flex flex-col overflow-hidden">
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="취향 분석 닫기"
            className="btn-press absolute top-5 right-5 z-30 w-8 h-8 rounded-full flex items-center justify-center text-[#555558] hover:text-[#1d1d1f] bg-[#f5f5f7] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Scrollable Interior */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 sm:p-8">
            {/* Modal Header */}
            <div className="mb-5 pr-8">
          <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#0066cc] mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI 취향 프로파일러</span>
          </div>
          <h3 className="font-display text-[26px] font-semibold text-[#1d1d1f] tracking-[0.196px]">
            AI 미식 DNA 취향 정밀 분석
          </h3>
          <p className="text-[13px] text-[#7a7a7a] mt-1">
            슬라이더를 조절하여 입맛 상태를 설정하면 알고리즘이 실시간 최적 식단을 매칭합니다.
          </p>
        </div>

        {/* Sliders Container */}
        <div className="space-y-4 mb-5 bg-[#f5f5f7] p-5 rounded-[16px] border border-[#e0e0e0]">
          {/* 1. Spiciness */}
          <div>
            <div className="flex justify-between items-center text-[13px] font-semibold mb-1.5">
              <span className="text-[#1d1d1f]">얼큰함 / 매운맛 선호도</span>
              <span className="text-[#0066cc] tabular-nums">
                {preferences.spiciness}%{' '}
                {preferences.spiciness < 30
                  ? '(순한맛)'
                  : preferences.spiciness < 70
                  ? '(적당히 칼칼)'
                  : '(화끈한 불맛)'}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={preferences.spiciness}
              onChange={(e) =>
                setPreferences({ ...preferences, spiciness: Number(e.target.value) })
              }
              className="w-full accent-[#0066cc] cursor-pointer"
            />
          </div>

          {/* 2. Soup */}
          <div>
            <div className="flex justify-between items-center text-[13px] font-semibold mb-1.5">
              <span className="text-[#1d1d1f]">뜨끈한 국물 vs 바삭한 볶음/구이</span>
              <span className="text-[#0066cc] tabular-nums">
                {preferences.soupPreference}%{' '}
                {preferences.soupPreference < 35
                  ? '(구이/바삭 선호)'
                  : preferences.soupPreference > 65
                  ? '(진한 국물파)'
                  : '(밸런스)'}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={preferences.soupPreference}
              onChange={(e) =>
                setPreferences({ ...preferences, soupPreference: Number(e.target.value) })
              }
              className="w-full accent-[#0066cc] cursor-pointer"
            />
          </div>

          {/* 3. Savory */}
          <div>
            <div className="flex justify-between items-center text-[13px] font-semibold mb-1.5">
              <span className="text-[#1d1d1f]">고기 육즙 & 진한 감칠맛</span>
              <span className="text-[#0066cc] tabular-nums">
                {preferences.savoryLevel}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={preferences.savoryLevel}
              onChange={(e) =>
                setPreferences({ ...preferences, savoryLevel: Number(e.target.value) })
              }
              className="w-full accent-[#0066cc] cursor-pointer"
            />
          </div>

          {/* 4. Sweetness */}
          <div>
            <div className="flex justify-between items-center text-[13px] font-semibold mb-1.5">
              <span className="text-[#1d1d1f]">단짠 밸런스</span>
              <span className="text-[#0066cc] tabular-nums">
                {preferences.sweetness}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={preferences.sweetness}
              onChange={(e) =>
                setPreferences({ ...preferences, sweetness: Number(e.target.value) })
              }
              className="w-full accent-[#0066cc] cursor-pointer"
            />
          </div>
        </div>

        {/* AI Analysis Diagnosis Box */}
        {topMatch && (
          <div className="p-4 rounded-[16px] bg-[#1d1d1f] text-white mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] text-[#2997ff] font-semibold flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5" />
                <span>AI 밥고리즘 매칭 처방</span>
              </span>
              <span className="bg-[#0066cc] text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full tabular-nums">
                {topMatch.matchScore}% 일치
              </span>
            </div>
            <div className="text-[14px] font-normal mb-1 text-white">
              오늘 취향에 가장 부합하는 메뉴는{' '}
              <span className="text-[#2997ff] font-semibold">"{topMatch.food.name}"</span> 입니다.
            </div>
            <p className="text-[12px] text-[#cccccc] leading-[1.47]">
              설정하신 {preferences.spiciness}%의 맵기와 {preferences.soupPreference}%의 국물 선호도를
              연산한 결과, {topMatch.food.whyRecommended}
            </p>
          </div>
        )}

        {/* Top 3 Matched List */}
        <div className="space-y-2 mb-5">
          <div className="text-[12px] font-semibold text-[#7a7a7a] mb-2">
            실시간 취향 싱크로율 TOP 3
          </div>
          {rankedDishes.slice(0, 3).map((item, idx) => (
            <div
              key={item.food.id}
              onClick={() => {
                onSelectFood(item.food);
                onClose();
              }}
              className="p-3 rounded-[12px] bg-[#f5f5f7] hover:bg-white border border-[#e0e0e0] hover:border-[#0071e3] transition-colors flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-white border border-[#e0e0e0] text-[#0066cc] font-semibold text-[12px] flex items-center justify-center tabular-nums">
                  {idx + 1}
                </span>
                <div>
                  <h5 className="text-[14px] font-semibold text-[#1d1d1f] group-hover:text-[#0066cc]">
                    {item.food.name}
                  </h5>
                  <div className="text-[12px] text-[#7a7a7a] tabular-nums">
                    {item.food.category} · ₩{item.food.avgPrice.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="text-right">
                  <div className="text-[12px] font-semibold text-[#0066cc] tabular-nums">
                    {item.matchScore}% 매칭
                  </div>
                  <div className="text-[11px] text-[#7a7a7a]">상세 보기</div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#7a7a7a] group-hover:text-[#0066cc] group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-[#e0e0e0] flex items-center justify-between">
          <button
            type="button"
            onClick={handleSaveProfile}
            className="btn-press px-4 py-2 bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13px] font-normal rounded-full flex items-center gap-1.5 cursor-pointer"
          >
            {savedSuccess ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>취향 저장 완료</span>
              </>
            ) : (
              <>
                <Sliders className="w-3.5 h-3.5" />
                <span>나의 입맛 프로필 저장</span>
              </>
            )}
          </button>

            <button
              type="button"
              onClick={onClose}
              className="btn-press px-4 py-2 rounded-full bg-[#f5f5f7] hover:bg-[#e5e5e7] text-[#1d1d1f] text-[13px] font-normal cursor-pointer"
            >
              닫기
            </button>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};
