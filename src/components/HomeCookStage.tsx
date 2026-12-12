import React, { useState, useMemo } from 'react';
import {
  ChefHat,
  Clock,
  Check,
  Shuffle,
  ShieldCheck,
  UtensilsCrossed,
  Heart,
  Share2,
  RefreshCw,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import {
  HomeCookMenu,
  homeCookMenus,
  getIngredientSubstitute,
} from '../data/homeCookData.ts';

interface HomeCookStageProps {
  menu: HomeCookMenu | null;
  totalCount: number;
  stomachFriendlyOnly: boolean;
  onShuffleSpotlight: () => void;
  onSelectAlternativeMenu: (menu: HomeCookMenu) => void;
  onConfirmChoice: (menu: HomeCookMenu) => void;
  isConfirmed: boolean;
  isLiked: boolean;
  onToggleLike: (menuId: number) => void;
  onShare?: (menu: HomeCookMenu) => void;
}

export const HomeCookStage: React.FC<HomeCookStageProps> = ({
  menu,
  totalCount,
  stomachFriendlyOnly,
  onShuffleSpotlight,
  onSelectAlternativeMenu,
  onConfirmChoice,
  isConfirmed,
  isLiked,
  onToggleLike,
  onShare,
}) => {
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const toggleIngredient = (ing: string) => {
    if (!menu) return;
    const key = `${menu.id}:${ing}`;
    setCheckedIngredients((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const checkedList = useMemo(() => {
    if (!menu) return [];
    return menu.ingredients.filter((ing) => checkedIngredients[`${menu.id}:${ing}`]);
  }, [menu, checkedIngredients]);

  const uncheckedList = useMemo(() => {
    if (!menu) return [];
    return menu.ingredients.filter((ing) => !checkedIngredients[`${menu.id}:${ing}`]);
  }, [menu, checkedIngredients]);

  // Recommend alternative menus when fewer than 3 ingredients are checked
  const alternativeMenus = useMemo(() => {
    if (!menu) return [];
    const pool = homeCookMenus.filter((candidate) => {
      if (candidate.id === menu.id) return false;
      if (stomachFriendlyOnly && !candidate.isGentleStomach) return false;
      return true;
    });

    // Score candidates by overlap with any checked ingredients and quick cook time
    return [...pool]
      .map((candidate) => {
        const overlapCount = checkedList.filter((checkedIng) =>
          candidate.ingredients.some((cIng) => {
            const base = checkedIng.split('(')[0].trim();
            return cIng.includes(base) || base.includes(cIng.split('(')[0].trim());
          })
        ).length;
        const minutes = parseInt(candidate.cookTime, 10) || 10;
        return {
          candidate,
          score: overlapCount * 10 - minutes * 0.2,
          overlapCount,
        };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [menu, checkedList, stomachFriendlyOnly]);

  // Recommend substitutions for missing ingredients when 3+ ingredients are checked
  const substitutionTargets = useMemo(() => {
    if (!menu) return [];
    const targets = uncheckedList.length > 0 ? uncheckedList : menu.ingredients.slice(0, 2);
    return targets.map((ing) => ({
      ingredient: ing,
      ...getIngredientSubstitute(ing),
    }));
  }, [menu, uncheckedList]);

  if (!menu) {
    return (
      <section
        id="result-stage"
        className="scroll-mt-14 bg-[#272729] text-white py-20"
      >
        <div className="max-w-[980px] mx-auto px-6 text-center">
          <p className="text-[14px] font-semibold text-[#2997ff] mb-2">
            냉털 집밥 추천 스테이지
          </p>
          <h2 className="font-display text-[32px] font-semibold text-white mb-3">
            조건에 맞는 냉털 레시피가 없습니다
          </h2>
          <p className="text-[16px] text-[#cccccc]">
            카테고리나 재료 검색어를 초기화하고 다시 추천을 받아보세요.
          </p>
        </div>
      </section>
    );
  }

  const handleShare = async () => {
    const formattedSteps = menu.recipeSteps
      .map((step, i) => `${i + 1}. ${step}`)
      .join('\n');
    const shareText = `[밥고리즘 냉털 레시피] 오늘 집밥은 "${menu.name}" (${menu.category} · ${menu.cookTime}) 어때요?\n\n필요 재료: ${menu.ingredients.join(', ')}\n\n조리 순서:\n${formattedSteps}`;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = shareText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    onShare?.(menu);
    setTimeout(() => setCopied(false), 2000);
  };

  const checkedCount = checkedList.length;
  const hasEnoughIngredients = checkedCount >= 3;

  return (
    <section
      id="result-stage"
      className="scroll-mt-14 bg-[#272729] text-white py-20"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Centered Header */}
        <div className="text-center mb-12">
          <p className="text-[14px] font-semibold tracking-[-0.224px] text-[#2997ff] mb-2">
            냉털(집밥) 추천 · {menu.category} · 조리시간 {menu.cookTime}
          </p>
          <h2 className="font-display text-[32px] sm:text-[44px] font-semibold leading-[1.1] tracking-[0] text-white mb-3 text-balance">
            {menu.name}
          </h2>
          <p className="text-[16px] text-[#cccccc] max-w-2xl mx-auto mb-6">
            {menu.tags.join(' · ')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {menu.isGentleStomach && (
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1d1d1f] border border-[#2997ff]/40 text-[12px] text-[#2997ff]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>위장 부담 적은 속 편한 식단</span>
              </div>
            )}

            {totalCount > 1 && (
              <button
                type="button"
                onClick={onShuffleSpotlight}
                className="btn-press inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1d1d1f] border border-white/15 hover:border-white/35 text-[12px] text-[#2997ff] cursor-pointer whitespace-nowrap"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>다른 냉털 메뉴 뽑기</span>
              </button>
            )}
          </div>
        </div>

        {/* 2-Column Home-Cook Spotlight Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Ingredients Checklist + Smart <3 vs >=3 Assistant */}
          <div className="lg:col-span-5 bg-[#1d1d1f] rounded-[18px] border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-white">
                  <UtensilsCrossed className="w-4 h-4 text-[#2997ff]" />
                  <span>필요한 기본 재료</span>
                </div>
                <span className="text-[12px] text-[#2997ff] font-semibold tabular-nums">
                  {checkedCount} / {menu.ingredients.length} 체크됨
                </span>
              </div>

              <p className="text-[13px] text-[#aaaaaa] mb-4">
                보유한 재료를 체크해 보세요. (3개 미만이면 다른 메뉴를, 3개 이상이면 부족한 재료의 대체재를 추천합니다)
              </p>

              <div className="space-y-2">
                {menu.ingredients.map((ing) => {
                  const checked = Boolean(checkedIngredients[`${menu.id}:${ing}`]);
                  return (
                    <button
                      key={ing}
                      type="button"
                      onClick={() => toggleIngredient(ing)}
                      className={`btn-press w-full px-4 py-2.5 rounded-[12px] border text-[14px] flex items-center justify-between cursor-pointer text-left ${
                        checked
                          ? 'bg-[#0066cc] border-[#0066cc] text-white'
                          : 'bg-[#272729] border-white/10 text-[#e5e5e7] hover:border-white/30'
                      }`}
                    >
                      <span className={checked ? 'font-semibold' : ''}>{ing}</span>
                      <span className="text-[12px] flex items-center gap-1 shrink-0">
                        {checked ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>보유</span>
                          </>
                        ) : (
                          <span className="text-[#86868b]">체크</span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Smart Suggestion Box: < 3 checked -> Other Menus | >= 3 checked -> Substitutable Ingredients */}
            <div className="p-4 rounded-[14px] bg-[#272729] border border-white/15">
              {!hasEnoughIngredients ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white">
                      <RefreshCw className="w-3.5 h-3.5 text-[#2997ff]" />
                      <span>체크된 재료가 3개 미만이에요</span>
                    </span>
                    <span className="text-[11px] text-[#2997ff] tabular-nums">
                      현재 {checkedCount}개
                    </span>
                  </div>
                  <p className="text-[12px] text-[#cccccc] leading-[1.45]">
                    {checkedCount > 0
                      ? `체크하신 재료(${checkedList.join(', ')})를 활용하거나 5분 내로 바로 만들 수 있는 다른 메뉴를 추천해 드릴게요.`
                      : '지금 가진 재료로 만들기 어렵다면, 더 간편하거나 잘 맞는 다른 냉털 메뉴를 골라보세요.'}
                  </p>

                  <div className="space-y-2 pt-1">
                    {alternativeMenus.map(({ candidate, overlapCount }) => (
                      <button
                        key={candidate.id}
                        type="button"
                        onClick={() => onSelectAlternativeMenu(candidate)}
                        className="btn-press w-full p-3 rounded-[10px] bg-[#1d1d1f] border border-white/10 hover:border-[#2997ff] text-left flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-[13px] font-semibold text-white truncate">
                            {candidate.name}
                          </div>
                          <div className="text-[11px] text-[#aaaaaa] mt-0.5 tabular-nums">
                            {candidate.category} · {candidate.cookTime}
                            {overlapCount > 0 ? ` · 선택 재료 ${overlapCount}개 일치` : ''}
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#2997ff] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white">
                      <Sparkles className="w-3.5 h-3.5 text-[#2997ff]" />
                      <span>
                        {uncheckedList.length > 0
                          ? '부족한 재료, 이렇게 대체해 보세요'
                          : '모든 재료 준비 완료 · 풍미 대체 팁'}
                      </span>
                    </span>
                    <span className="text-[11px] text-[#2997ff] tabular-nums">
                      {checkedCount}개 보유 확인
                    </span>
                  </div>

                  <p className="text-[12px] text-[#cccccc] leading-[1.45]">
                    {uncheckedList.length > 0
                      ? `이미 ${checkedCount}개 이상 준비되어 있어 바로 요리가 가능해요! 없는 재료는 집안의 대체 재료로 채워보세요.`
                      : '모든 재료가 준비되었지만, 취향에 따라 아래 대체 재료로 색다르게 변주해 볼 수도 있어요.'}
                  </p>

                  <div className="space-y-2 pt-1">
                    {substitutionTargets.map((item) => (
                      <div
                        key={item.ingredient}
                        className="p-3 rounded-[10px] bg-[#1d1d1f] border border-white/10"
                      >
                        <div className="text-[12px] font-semibold text-white mb-0.5">
                          {item.ingredient}{' '}
                          <span className="text-[#2997ff] font-normal">→ {item.substitute}</span>
                        </div>
                        <div className="text-[11px] text-[#aaaaaa] leading-snug">
                          {item.reason}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Detailed Recipe Steps, Overview & Decision CTA */}
          <div className="lg:col-span-7 bg-[#1d1d1f] rounded-[18px] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-white">
                  <ChefHat className="w-4 h-4 text-[#2997ff]" />
                  <span>상세 초간단 레시피 가이드</span>
                </div>
                <span className="text-[13px] text-[#cccccc] inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#2997ff]" />
                  <span>{menu.category} · {menu.cookTime} 완성</span>
                </span>
              </div>

              {/* Detailed Prose Summary */}
              <div className="p-4 sm:p-5 rounded-[14px] bg-[#272729] border border-white/10">
                <div className="text-[12px] font-semibold text-[#2997ff] mb-1.5">
                  한눈에 보는 조리 핵심 요약
                </div>
                <p className="text-[15px] sm:text-[16px] font-normal leading-[1.6] text-[#e5e5e7] break-keep">
                  {menu.recipe}
                </p>
              </div>

              {/* Numbered Step-by-Step Guide */}
              <div className="space-y-3">
                <div className="text-[13px] font-semibold text-white">
                  단계별 상세 조리 순서
                </div>
                <ol className="space-y-2.5">
                  {menu.recipeSteps.map((step, idx) => (
                    <li
                      key={idx}
                      className="p-3.5 rounded-[12px] bg-[#272729] border border-white/10 flex items-start gap-3 text-[14px] leading-[1.55] text-[#e5e5e7]"
                    >
                      <span className="text-[#2997ff] font-semibold tabular-nums shrink-0 mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span className="break-keep">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Chef Tip + Stomach / Savings Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                <div className="p-4 rounded-[12px] bg-[#272729] border border-white/10">
                  <div className="text-[#2997ff] font-semibold mb-1">실패 없는 조리 팁</div>
                  <div className="text-[#e5e5e7] leading-[1.45] break-keep">
                    {menu.chefTip}
                  </div>
                </div>
                <div className="p-4 rounded-[12px] bg-[#272729] border border-white/10 flex flex-col justify-between">
                  <div>
                    <div className="text-[#86868b] mb-1">위장 컨디션 · 절약 효과</div>
                    <div className="text-white font-semibold">
                      {menu.isGentleStomach
                        ? '자극이 적어 속이 편안한 식단'
                        : '감칠맛이 살아있는 든든한 집밥'}
                    </div>
                  </div>
                  <div className="text-[#2997ff] font-semibold tabular-nums mt-2">
                    외식 대비 약 ₩8,000 ~ ₩12,000 절약
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onToggleLike(menu.id)}
                  className={`btn-press px-4 py-2.5 rounded-full border text-[14px] flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    isLiked
                      ? 'bg-[#0066cc] border-[#0066cc] text-white'
                      : 'bg-transparent border-white/25 text-white hover:border-white/50'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{isLiked ? '저장됨' : '레시피 찜하기'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="레시피 공유 메시지 복사"
                  className={`btn-press px-4 py-2.5 rounded-full border text-[14px] flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    copied
                      ? 'bg-[#0066cc]/20 border-[#2997ff] text-[#2997ff]'
                      : 'bg-transparent border-white/25 text-white hover:border-white/50'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>복사됨</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>공유하기</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => onConfirmChoice(menu)}
                className="btn-press px-6 py-2.5 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[16px] font-normal flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Check className="w-4 h-4" />
                <span>{isConfirmed ? '오늘 집밥 확정됨' : '오늘 이걸로 해먹기'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
