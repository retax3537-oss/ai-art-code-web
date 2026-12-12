import React from 'react';
import {
  Search,
  X,
  RotateCcw,
  Check,
  ShieldCheck,
  Store,
  ChefHat,
  Refrigerator,
} from 'lucide-react';
import {
  SITUATION_OPTIONS,
  CATEGORY_OPTIONS,
  SPICY_OPTIONS,
  BUDGET_OPTIONS,
} from '../data/foodData.ts';
import { EMOJI_MOOD_OPTIONS, EmojiMoodOption } from '../data/foodExtensions.ts';
import {
  HOME_COOK_CATEGORY_OPTIONS,
  FRIDGE_STAPLE_CHIPS,
} from '../data/homeCookData.ts';
import { DiningMode } from './Hero.tsx';

export interface FilterState {
  searchQuery: string;
  situations: string[];
  categories: string[];
  spiciness: number[];
  budgets: string[];
  activeMoodId: string | null;
  stomachFriendlyOnly: boolean;
  excludeSpicy: boolean;
  excludeFlour: boolean;
  excludeHeavy: boolean;
  homeCookCategory: 'all' | '한식' | '일식' | '양식';
  fridgeIngredients: string[];
}

interface FilterSectionProps {
  diningMode: DiningMode;
  onChangeDiningMode: (mode: DiningMode) => void;
  filters: FilterState;
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalMatches: number;
  onQuickPickOne: () => void;
}

export const FilterSection: React.FC<FilterSectionProps> = ({
  diningMode,
  onChangeDiningMode,
  filters,
  onFilterChange,
  onResetFilters,
  totalMatches,
  onQuickPickOne,
}) => {
  const isFiltered =
    filters.searchQuery !== '' ||
    filters.situations.length > 0 ||
    filters.categories.length > 0 ||
    filters.spiciness.length > 0 ||
    filters.budgets.length > 0 ||
    filters.stomachFriendlyOnly ||
    filters.excludeSpicy ||
    filters.excludeFlour ||
    filters.excludeHeavy ||
    filters.activeMoodId !== null ||
    filters.homeCookCategory !== 'all' ||
    filters.fridgeIngredients.length > 0;

  const toggleItem = <T,>(list: T[], item: T): T[] => {
    return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
  };

  const handleSelectMood = (mood: EmojiMoodOption) => {
    if (filters.activeMoodId === mood.id) {
      onFilterChange({
        activeMoodId: null,
        stomachFriendlyOnly: false,
        excludeSpicy: false,
        excludeFlour: false,
        excludeHeavy: false,
        situations: [],
        categories: [],
        spiciness: [],
      });
      return;
    }

    onFilterChange({
      activeMoodId: mood.id,
      stomachFriendlyOnly: Boolean(mood.preset.stomachFriendlyOnly),
      excludeSpicy: Boolean(mood.preset.excludeSpicy),
      excludeFlour: Boolean(mood.preset.excludeFlour),
      excludeHeavy: Boolean(mood.preset.excludeHeavy),
      situations: mood.preset.situations ?? [],
      categories: mood.preset.categories ?? [],
      spiciness: mood.preset.spiciness ?? [],
    });
  };

  return (
    <section
      id="filter-section"
      className="scroll-mt-14 bg-[#f5f5f7] text-[#1d1d1f] py-20"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Section Header + Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[14px] font-semibold tracking-[-0.224px] text-[#7a7a7a] mb-1.5">
              맞춤 식단 컨피규레이터
            </p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] tracking-[0] text-[#1d1d1f]">
              {diningMode === 'homecook'
                ? '냉장고 재료로 만드는 집밥을 고르세요.'
                : '오늘 컨디션에 맞게 고르세요.'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isFiltered && (
              <button
                type="button"
                onClick={onResetFilters}
                className="btn-press px-[15px] py-2 rounded-[8px] bg-[#fafafc] border-[3px] border-[#f0f0f0] text-[14px] text-[#333333] hover:text-[#1d1d1f] flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>초기화</span>
              </button>
            )}

            <button
              type="button"
              onClick={onQuickPickOne}
              className="btn-press px-[22px] py-[10px] rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] font-normal cursor-pointer whitespace-nowrap"
            >
              {diningMode === 'homecook' ? '조건 내 냉털 메뉴 추천' : '조건 내 원클릭 추천'}
            </button>
          </div>
        </div>

        {/* Mode Switcher Tab Bar: 사먹기(외식/배달) vs 해먹기(냉털 집밥) */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-2 rounded-[18px] bg-white border border-[#e0e0e0]">
          <div className="grid grid-cols-2 gap-1.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onChangeDiningMode('eatout')}
              className={`btn-press px-5 py-2.5 rounded-full text-[14px] flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                diningMode === 'eatout'
                  ? 'bg-[#0066cc] text-white font-semibold'
                  : 'bg-[#f5f5f7] text-[#333333] hover:text-[#1d1d1f] font-normal'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>사먹기 (외식/배달)</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeDiningMode('homecook')}
              className={`btn-press px-5 py-2.5 rounded-full text-[14px] flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                diningMode === 'homecook'
                  ? 'bg-[#0066cc] text-white font-semibold'
                  : 'bg-[#f5f5f7] text-[#333333] hover:text-[#1d1d1f] font-normal'
              }`}
            >
              <ChefHat className="w-4 h-4" />
              <span>해먹기 (냉털 집밥)</span>
            </button>
          </div>

          <div className="px-3 text-[13px] text-[#555558] tabular-nums">
            {diningMode === 'homecook' ? (
              <span>
                현재 <strong className="text-[#0066cc] font-semibold">냉털(집밥) 모드</strong> · 자취 레시피 20종 탐색
              </span>
            ) : (
              <span>
                현재 <strong className="text-[#1d1d1f] font-semibold">사먹기 모드</strong> · 인기 브랜드 50종 탐색
              </span>
            )}
          </div>
        </div>

        {diningMode === 'homecook' ? (
          /* ================= 냉털(집밥) 모드 전용 필터 UI ================= */
          <div className="bg-white rounded-[18px] border border-[#e0e0e0] p-6 sm:p-8 space-y-7">
            {/* Gentle Stomach Filter (Strict isGentleStomach === true) */}
            <div className="pb-6 border-b border-[#f0f0f0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#0066cc] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[17px] font-semibold text-[#1d1d1f] tracking-[-0.374px]">
                    위장 편안한 ‘속 편한 식단’ 냉털 필터
                  </h3>
                  <p className="text-[14px] text-[#7a7a7a] tracking-[-0.224px] mt-0.5">
                    활성화하면 순두부 계란탕, 버터 간장 계란밥, 우유 리조또 등 속이 편안한 메뉴만 선별해 추천합니다.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onFilterChange({
                    stomachFriendlyOnly: !filters.stomachFriendlyOnly,
                  })
                }
                className={`btn-press px-4 py-2 rounded-full text-[14px] cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  filters.stomachFriendlyOnly
                    ? 'bg-[#0066cc] text-white font-semibold'
                    : 'bg-white border-2 border-[#e0e0e0] text-[#1d1d1f] hover:border-[#0071e3]'
                }`}
              >
                {filters.stomachFriendlyOnly && <Check className="w-3.5 h-3.5" />}
                <span>속 편한 식단만 보기</span>
              </button>
            </div>

            {/* Search Input (Menu name or Fridge ingredient) */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-[#7a7a7a]">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={filters.searchQuery}
                onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
                placeholder="메뉴명 또는 냉장고 속 재료 검색 (예: 두부, 참치, 계란, 스팸, 우유)..."
                className="w-full h-[44px] pl-11 pr-11 bg-white text-[#1d1d1f] placeholder-[#7a7a7a] rounded-full border border-black/10 focus:border-[#0071e3] focus:outline-none text-[16px] tracking-[-0.3px]"
              />
              {filters.searchQuery && (
                <button
                  type="button"
                  onClick={() => onFilterChange({ searchQuery: '' })}
                  aria-label="검색어 지우기"
                  className="absolute inset-y-0 right-0 pr-5 flex items-center text-[#7a7a7a] hover:text-[#1d1d1f] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category & Multi-Select Fridge Staples */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
              <div>
                <div className="text-[14px] font-semibold text-[#1d1d1f] mb-2.5">
                  집밥 카테고리
                </div>
                <div className="flex flex-wrap gap-2">
                  {HOME_COOK_CATEGORY_OPTIONS.map((cat) => {
                    const isSelected = filters.homeCookCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => onFilterChange({ homeCookCategory: cat.id })}
                        className={`btn-press px-4 py-2 rounded-full text-[14px] cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-white border-2 border-[#0071e3] text-[#1d1d1f] font-semibold'
                            : 'bg-white border border-[#e0e0e0] text-[#333333] hover:border-[#0066cc]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-[14px] font-semibold text-[#1d1d1f] mb-2.5 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5">
                    <Refrigerator className="w-4 h-4 text-[#0066cc]" />
                    <span>냉장고 보유 재료 빠른 선택 (복수 선택)</span>
                  </span>
                  {filters.fridgeIngredients.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onFilterChange({ fridgeIngredients: [] })}
                      className="text-[12px] text-[#0066cc] hover:underline cursor-pointer tabular-nums"
                    >
                      {filters.fridgeIngredients.length}개 선택됨 · 해제
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {FRIDGE_STAPLE_CHIPS.map((ing) => {
                    const isSelected = filters.fridgeIngredients.includes(ing);
                    return (
                      <button
                        key={ing}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          onFilterChange({
                            fridgeIngredients: toggleItem(filters.fridgeIngredients, ing),
                          })
                        }
                        className={`btn-press px-3.5 py-1.5 rounded-full text-[13px] cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                          isSelected
                            ? 'bg-white border-2 border-[#0071e3] text-[#1d1d1f] font-semibold'
                            : 'bg-white border border-[#e0e0e0] text-[#333333] hover:border-[#0066cc]'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 text-[#0066cc]" />}
                        <span>{ing}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Match Summary */}
            <div className="pt-5 border-t border-[#f0f0f0] flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#7a7a7a]">
              <span>
                현재 조건에 맞는 냉털 레시피{' '}
                <strong className="text-[#1d1d1f] font-semibold tabular-nums">
                  {totalMatches}개
                </strong>
              </span>
              <span>
                {filters.fridgeIngredients.length > 0
                  ? `선택 재료(${filters.fridgeIngredients.join(', ')}) 포함량 순 정렬됨`
                  : filters.stomachFriendlyOnly
                  ? '속 편한 식단(isGentleStomach) 필터링 적용됨'
                  : '한식 8종 · 일식 6종 · 양식 6종 실시간 필터링'}
              </span>
            </div>
          </div>
        ) : (
          /* ================= 기존 사먹기(외식/배달) 모드 필터 UI ================= */
          <>
            {/* 01. Emoji Mood Configurator Chips */}
            <div className="mb-8">
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-[14px] font-semibold text-[#1d1d1f] tracking-[-0.224px]">
                  01. 지금 기분과 속 상태 선택
                </span>
                <span className="text-[12px] text-[#7a7a7a]">
                  선택 시 체질 및 상황 조건이 자동 구성됩니다
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {EMOJI_MOOD_OPTIONS.map((mood) => {
                  const active = filters.activeMoodId === mood.id;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => handleSelectMood(mood)}
                      className={`btn-press px-4 py-3.5 rounded-[18px] bg-white text-left cursor-pointer flex flex-col justify-between ${
                        active
                          ? 'border-2 border-[#0071e3]'
                          : 'border border-[#e0e0e0] hover:border-[#0066cc]'
                      }`}
                    >
                      <div className="text-2xl mb-2">{mood.emoji}</div>
                      <div>
                        <div className="text-[14px] font-semibold text-[#1d1d1f] leading-snug tracking-[-0.224px]">
                          {mood.label}
                        </div>
                        <div className="text-[12px] text-[#7a7a7a] mt-0.5 leading-snug">
                          {mood.sublabel}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Utility Filter Container Card */}
            <div className="bg-white rounded-[18px] border border-[#e0e0e0] p-6 sm:p-8 space-y-7">
              {/* 02. Stomach-Friendly & Constitution Configurator */}
              <div className="pb-6 border-b border-[#f0f0f0]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#0066cc] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-[17px] font-semibold text-[#1d1d1f] tracking-[-0.374px]">
                        위장 · 체질 맞춤형 ‘속 편한 식단’ 필터
                      </h3>
                      <p className="text-[14px] text-[#7a7a7a] tracking-[-0.224px] mt-0.5">
                        자극적인 양념, 밀가루, 기름진 요리를 제외하고 맑은 국물·백반·쌀면·포케를 우선 추천합니다.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onFilterChange({
                        stomachFriendlyOnly: !filters.stomachFriendlyOnly,
                        activeMoodId: null,
                      })
                    }
                    className={`btn-press px-4 py-2 rounded-full text-[14px] cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      filters.stomachFriendlyOnly
                        ? 'bg-[#0066cc] text-white'
                        : 'bg-white border-2 border-[#e0e0e0] text-[#1d1d1f] hover:border-[#0071e3]'
                    }`}
                  >
                    {filters.stomachFriendlyOnly && <Check className="w-3.5 h-3.5" />}
                    <span>속 편한 식단 우선</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onFilterChange({
                        excludeSpicy: !filters.excludeSpicy,
                        activeMoodId: null,
                      })
                    }
                    className={`btn-press px-4 py-3 rounded-full text-[14px] tracking-[-0.224px] flex items-center justify-between cursor-pointer ${
                      filters.excludeSpicy
                        ? 'bg-white border-2 border-[#0071e3] text-[#1d1d1f] font-semibold'
                        : 'bg-white border border-[#e0e0e0] text-[#333333] hover:border-[#0066cc]'
                    }`}
                  >
                    <span>자극적 · 매운 양념 배제</span>
                    <span className="text-[12px] text-[#0066cc]">
                      {filters.excludeSpicy ? '적용' : '선택'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onFilterChange({
                        excludeFlour: !filters.excludeFlour,
                        activeMoodId: null,
                      })
                    }
                    className={`btn-press px-4 py-3 rounded-full text-[14px] tracking-[-0.224px] flex items-center justify-between cursor-pointer ${
                      filters.excludeFlour
                        ? 'bg-white border-2 border-[#0071e3] text-[#1d1d1f] font-semibold'
                        : 'bg-white border border-[#e0e0e0] text-[#333333] hover:border-[#0066cc]'
                    }`}
                  >
                    <span>밀가루(면·빵·튀김옷) 배제</span>
                    <span className="text-[12px] text-[#0066cc]">
                      {filters.excludeFlour ? '적용' : '선택'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onFilterChange({
                        excludeHeavy: !filters.excludeHeavy,
                        activeMoodId: null,
                      })
                    }
                    className={`btn-press px-4 py-3 rounded-full text-[14px] tracking-[-0.224px] flex items-center justify-between cursor-pointer ${
                      filters.excludeHeavy
                        ? 'bg-white border-2 border-[#0071e3] text-[#1d1d1f] font-semibold'
                        : 'bg-white border border-[#e0e0e0] text-[#333333] hover:border-[#0066cc]'
                    }`}
                  >
                    <span>고자극 · 기름진 음식 배제</span>
                    <span className="text-[12px] text-[#0066cc]">
                      {filters.excludeHeavy ? '적용' : '선택'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Search Input */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-[#7a7a7a]">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={filters.searchQuery}
                  onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
                  placeholder="브랜드 또는 메뉴 검색 (예: 미분당, 본죽, 롤링파스타, 배떡, 포케올데이)..."
                  className="w-full h-[44px] pl-11 pr-11 bg-white text-[#1d1d1f] placeholder-[#7a7a7a] rounded-full border border-black/10 focus:border-[#0071e3] focus:outline-none text-[17px] tracking-[-0.374px]"
                />
                {filters.searchQuery && (
                  <button
                    type="button"
                    onClick={() => onFilterChange({ searchQuery: '' })}
                    aria-label="검색어 지우기"
                    className="absolute inset-y-0 right-0 pr-5 flex items-center text-[#7a7a7a] hover:text-[#1d1d1f] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Situation Configurator Chips */}
              <div>
                <div className="text-[14px] font-semibold text-[#1d1d1f] tracking-[-0.224px] mb-3 flex items-center justify-between">
                  <span>상황별 조건 (다중 선택)</span>
                  {filters.situations.length > 0 && (
                    <span className="text-[12px] text-[#0066cc] tabular-nums">
                      {filters.situations.length}개 선택됨
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onFilterChange({ situations: [], activeMoodId: null })}
                    className={`btn-press px-4 py-2 rounded-full text-[14px] cursor-pointer whitespace-nowrap ${
                      filters.situations.length === 0
                        ? 'bg-[#1d1d1f] text-white'
                        : 'bg-white border border-[#e0e0e0] text-[#333333] hover:border-[#0066cc]'
                    }`}
                  >
                    전체 상황
                  </button>

                  {SITUATION_OPTIONS.map((opt) => {
                    const isSelected = filters.situations.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onFilterChange({
                            situations: toggleItem(filters.situations, opt.id),
                            activeMoodId: null,
                          })
                        }
                        className={`btn-press px-4 py-2 rounded-full text-[14px] flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-white border-2 border-[#0071e3] text-[#1d1d1f] font-semibold'
                            : 'bg-white border border-[#e0e0e0] text-[#333333] hover:border-[#0066cc]'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#0066cc]" />}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Category, Spiciness & Budget Chips */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-5 border-t border-[#f0f0f0]">
                <div>
                  <div className="text-[14px] font-semibold text-[#1d1d1f] mb-2.5">
                    음식 종류
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORY_OPTIONS.map((cat) => {
                      const isSelected = filters.categories.includes(cat.id);
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() =>
                            onFilterChange({
                              categories: toggleItem(filters.categories, cat.id),
                              activeMoodId: null,
                            })
                          }
                          className={`btn-press px-3.5 py-1.5 rounded-full text-[14px] cursor-pointer whitespace-nowrap ${
                            isSelected
                              ? 'bg-white border-2 border-[#0071e3] text-[#1d1d1f] font-semibold'
                              : 'bg-white border border-[#e0e0e0] text-[#333333] hover:border-[#0066cc]'
                          }`}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-[14px] font-semibold text-[#1d1d1f] mb-2.5">
                    맵기 정도
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SPICY_OPTIONS.map((item) => {
                      const isSelected = filters.spiciness.includes(item.value);
                      return (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() =>
                            onFilterChange({
                              spiciness: toggleItem(filters.spiciness, item.value),
                              activeMoodId: null,
                            })
                          }
                          className={`btn-press px-3 py-1.5 rounded-full text-[13px] truncate cursor-pointer ${
                            isSelected
                              ? 'bg-white border-2 border-[#0071e3] text-[#1d1d1f] font-semibold'
                              : 'bg-white border border-[#e0e0e0] text-[#333333] hover:border-[#0066cc]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-[14px] font-semibold text-[#1d1d1f] mb-2.5">
                    1인당 예산
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {BUDGET_OPTIONS.map((b) => {
                      const isSelected = filters.budgets.includes(b.id);
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() =>
                            onFilterChange({
                              budgets: toggleItem(filters.budgets, b.id),
                              activeMoodId: null,
                            })
                          }
                          className={`btn-press px-4 py-1.5 rounded-full text-[13px] text-left truncate cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? 'bg-white border-2 border-[#0071e3] text-[#1d1d1f] font-semibold'
                              : 'bg-white border border-[#e0e0e0] text-[#333333] hover:border-[#0066cc]'
                          }`}
                        >
                          <span>{b.label}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#0066cc]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Match Summary */}
              <div className="pt-5 border-t border-[#f0f0f0] flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#7a7a7a]">
                <span>
                  선택 조건에 맞는 메뉴{' '}
                  <strong className="text-[#1d1d1f] font-semibold tabular-nums">
                    {totalMatches}개
                  </strong>
                </span>
                <span>
                  {filters.stomachFriendlyOnly
                    ? '속 편한 식단 우선 정렬 적용됨'
                    : '전체 브랜드 카탈로그 실시간 필터링'}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
