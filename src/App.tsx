import { useState, useMemo, useEffect, useRef } from 'react';
import { Header } from './components/Header.tsx';
import { Hero, DiningMode } from './components/Hero.tsx';
import { FilterSection, FilterState } from './components/FilterSection.tsx';
import { RecommendationStage } from './components/RecommendationStage.tsx';
import { FoodGrid } from './components/FoodGrid.tsx';
import { HomeCookStage } from './components/HomeCookStage.tsx';
import { HomeCookGrid } from './components/HomeCookGrid.tsx';
import { PricingSection } from './components/PricingSection.tsx';
import { CreditsSection } from './components/CreditsSection.tsx';
import { Footer } from './components/Footer.tsx';
import { RouletteModal } from './components/RouletteModal.tsx';
import { TasteProfileModal } from './components/TasteProfileModal.tsx';
import { FoodDetailModal } from './components/FoodDetailModal.tsx';
import { IndecisionPopup } from './components/IndecisionPopup.tsx';
import { FOOD_DATABASE, FoodItem } from './data/foodData.ts';
import { getFoodExtras } from './data/foodExtensions.ts';
import { homeCookMenus, HomeCookMenu } from './data/homeCookData.ts';
import confetti from 'canvas-confetti';

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  situations: [],
  categories: [],
  spiciness: [],
  budgets: [],
  activeMoodId: null,
  stomachFriendlyOnly: false,
  excludeSpicy: false,
  excludeFlour: false,
  excludeHeavy: false,
  homeCookCategory: 'all',
  fridgeIngredients: [],
};

export default function App() {
  const [diningMode, setDiningMode] = useState<DiningMode>('eatout');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const [likedFoodIds, setLikedFoodIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bobgorithm_likes');
      return saved ? JSON.parse(saved) : ['mibundang_pho', 'bonjuk_bibimbap', 'poke_all_day'];
    } catch {
      return ['mibundang_pho', 'bonjuk_bibimbap', 'poke_all_day'];
    }
  });

  const [likedHomeCookIds, setLikedHomeCookIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('bobgorithm_homecook_likes');
      return saved ? JSON.parse(saved) : [101, 103, 203];
    } catch {
      return [101, 103, 203];
    }
  });

  const [currentPlan, setCurrentPlan] = useState<'basic' | 'pro'>(() => {
    return (localStorage.getItem('bobgorithm_plan') as 'basic' | 'pro') || 'basic';
  });

  // Modals
  const [isRouletteOpen, setIsRouletteOpen] = useState(false);
  const [isTasteProfileOpen, setIsTasteProfileOpen] = useState(false);
  const [selectedFoodDetail, setSelectedFoodDetail] = useState<FoodItem | null>(null);

  // Spotlight items
  const [spotlightFoodId, setSpotlightFoodId] = useState<string>('mibundang_pho');
  const [spotlightHomeCookId, setSpotlightHomeCookId] = useState<number>(101);
  const [isHomeCookConfirmed, setIsHomeCookConfirmed] = useState<boolean>(false);

  // 10-Second Indecision Timer Easter Egg state
  const [countdownSeconds, setCountdownSeconds] = useState<number>(10);
  const [timerPaused, setTimerPaused] = useState<boolean>(false);
  const [isStageInView, setIsStageInView] = useState<boolean>(false);
  const [isMenuConfirmed, setIsMenuConfirmed] = useState<boolean>(false);
  const [indecisionPopupFood, setIndecisionPopupFood] = useState<FoodItem | null>(null);
  const hasTriggeredTimerRef = useRef<boolean>(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  // 1. Eat-out filtered foods
  const filteredFoods = useMemo(() => {
    const matched = FOOD_DATABASE.filter((food) => {
      const extras = getFoodExtras(food);

      if (filters.searchQuery.trim()) {
        const query = filters.searchQuery.trim().toLowerCase();
        const inBrand = food.brandName.toLowerCase().includes(query);
        const inName = food.name.toLowerCase().includes(query);
        const inEng = food.englishName.toLowerCase().includes(query);
        const inDesc = food.description.toLowerCase().includes(query);
        const inPairing = food.pairingTips.toLowerCase().includes(query);
        const inCategory = food.category.toLowerCase().includes(query);
        if (!inBrand && !inName && !inEng && !inDesc && !inPairing && !inCategory) {
          return false;
        }
      }

      if (filters.stomachFriendlyOnly && !extras.stomachProfile.isStomachFriendly) {
        return false;
      }
      if (filters.excludeSpicy && food.spiciness > 1) {
        return false;
      }
      if (filters.excludeFlour && !extras.stomachProfile.flourFree) {
        return false;
      }
      if (filters.excludeHeavy && !extras.stomachProfile.lowIrritant) {
        return false;
      }

      if (filters.situations.length > 0) {
        const matchesSituation = food.situation.some((s) => filters.situations.includes(s));
        if (!matchesSituation) return false;
      }

      if (filters.categories.length > 0) {
        if (!filters.categories.includes(food.category)) return false;
      }

      if (filters.spiciness.length > 0) {
        if (!filters.spiciness.includes(food.spiciness)) return false;
      }

      if (filters.budgets.length > 0) {
        if (!filters.budgets.includes(food.priceTier)) return false;
      }

      return true;
    });

    if (filters.stomachFriendlyOnly) {
      return [...matched].sort(
        (a, b) =>
          getFoodExtras(b).stomachProfile.comfortScore -
          getFoodExtras(a).stomachProfile.comfortScore
      );
    }

    return matched;
  }, [filters]);

  // 2. Home-cook (냉털 집밥) filtered menus with multi-ingredient match ranking
  const filteredHomeCookMenus = useMemo(() => {
    const matched = homeCookMenus
      .filter((menu) => {
        if (filters.stomachFriendlyOnly && !menu.isGentleStomach) {
          return false;
        }

        if (filters.homeCookCategory !== 'all' && menu.category !== filters.homeCookCategory) {
          return false;
        }

        if (filters.fridgeIngredients.length > 0) {
          const hasAnySelected = filters.fridgeIngredients.some((selectedIng) =>
            menu.ingredients.some((ing) =>
              ing.toLowerCase().includes(selectedIng.toLowerCase())
            )
          );
          if (!hasAnySelected) return false;
        }

        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.trim().toLowerCase();
          const inName = menu.name.toLowerCase().includes(q);
          const inCat = menu.category.toLowerCase().includes(q);
          const inRecipe = menu.recipe.toLowerCase().includes(q);
          const inSteps = menu.recipeSteps.some((s) => s.toLowerCase().includes(q));
          const inIngs = menu.ingredients.some((ing) => ing.toLowerCase().includes(q));
          const inTags = menu.tags.some((t) => t.toLowerCase().includes(q));
          if (!inName && !inCat && !inRecipe && !inSteps && !inIngs && !inTags) {
            return false;
          }
        }

        return true;
      });

    if (filters.fridgeIngredients.length > 0) {
      return [...matched].sort((a, b) => {
        const countMatches = (m: HomeCookMenu) =>
          filters.fridgeIngredients.filter((sel) =>
            m.ingredients.some((ing) => ing.toLowerCase().includes(sel.toLowerCase()))
          ).length;
        return countMatches(b) - countMatches(a);
      });
    }

    return matched;
  }, [filters]);

  // Spotlights synced with filtered pools
  const spotlightFood = useMemo(() => {
    if (filteredFoods.length === 0) return null;
    const found = filteredFoods.find((f) => f.id === spotlightFoodId);
    return found || filteredFoods[0];
  }, [filteredFoods, spotlightFoodId]);

  const spotlightHomeCook = useMemo(() => {
    if (filteredHomeCookMenus.length === 0) return null;
    const found = filteredHomeCookMenus.find((m) => m.id === spotlightHomeCookId);
    return found || filteredHomeCookMenus[0];
  }, [filteredHomeCookMenus, spotlightHomeCookId]);

  const handleNavClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChangeDiningMode = (mode: DiningMode, scrollToFilter = false) => {
    setDiningMode(mode);
    setIsHomeCookConfirmed(false);
    setIsMenuConfirmed(false);
    if (mode === 'homecook') {
      showToast('해먹기(냉털 집밥) 모드로 전환되었습니다.');
    } else {
      showToast('사먹기(외식/배달) 모드로 전환되었습니다.');
    }
    if (scrollToFilter) {
      setTimeout(() => handleNavClick('filter-section'), 50);
    }
  };

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setIsMenuConfirmed(false);
    setIsHomeCookConfirmed(false);
    setCountdownSeconds(10);
    hasTriggeredTimerRef.current = false;
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setIsMenuConfirmed(false);
    setIsHomeCookConfirmed(false);
    setCountdownSeconds(10);
    hasTriggeredTimerRef.current = false;
    showToast('모든 필터가 초기화되었습니다.');
  };

  const handleActivateStomachMode = () => {
    if (diningMode === 'homecook') {
      setFilters((prev) => ({
        ...prev,
        stomachFriendlyOnly: true,
      }));
      setIsHomeCookConfirmed(false);
      handleNavClick('result-stage');
      showToast('속 편한 냉털 집밥(isGentleStomach) 모드가 적용되었습니다.');
      return;
    }

    setFilters({
      ...DEFAULT_FILTERS,
      activeMoodId: 'stomach_care',
      stomachFriendlyOnly: true,
      excludeSpicy: true,
      excludeFlour: true,
      excludeHeavy: true,
    });
    setIsMenuConfirmed(false);
    setCountdownSeconds(10);
    hasTriggeredTimerRef.current = false;
    handleNavClick('result-stage');
    showToast('위장·체질 맞춤 속 편한 식단 모드가 적용되었습니다.');
  };

  const handleToggleLike = (foodId: string) => {
    setLikedFoodIds((prev) => {
      let updated: string[];
      if (prev.includes(foodId)) {
        updated = prev.filter((id) => id !== foodId);
        showToast('찜 목록에서 제외되었습니다.');
      } else {
        updated = [...prev, foodId];
        showToast('찜 목록에 저장되었습니다.');
      }
      localStorage.setItem('bobgorithm_likes', JSON.stringify(updated));
      return updated;
    });
  };

  const handleToggleHomeCookLike = (menuId: number) => {
    setLikedHomeCookIds((prev) => {
      let updated: number[];
      if (prev.includes(menuId)) {
        updated = prev.filter((id) => id !== menuId);
        showToast('레시피 찜 목록에서 제외되었습니다.');
      } else {
        updated = [...prev, menuId];
        showToast('레시피가 찜 목록에 저장되었습니다.');
      }
      localStorage.setItem('bobgorithm_homecook_likes', JSON.stringify(updated));
      return updated;
    });
  };

  const handleConfirmMenu = (food: FoodItem) => {
    setIsMenuConfirmed(true);
    setIndecisionPopupFood(null);
    setSpotlightFoodId(food.id);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#0066cc', '#2997ff', '#1d1d1f', '#d2d2d7'],
    });
    showToast(`오늘의 메뉴 확정: ${food.name}`);
  };

  const handleConfirmHomeCook = (menu: HomeCookMenu) => {
    setIsHomeCookConfirmed(true);
    setSpotlightHomeCookId(menu.id);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#0066cc', '#2997ff', '#1d1d1f', '#d2d2d7'],
    });
    showToast(`오늘의 냉털 집밥 확정: ${menu.name}`);
  };

  const handleQuickPickOne = () => {
    if (diningMode === 'homecook') {
      const pool = filteredHomeCookMenus.length > 0 ? filteredHomeCookMenus : homeCookMenus;
      const randomPick = pool[Math.floor(Math.random() * pool.length)];
      setSpotlightHomeCookId(randomPick.id);
      setIsHomeCookConfirmed(false);

      confetti({
        particleCount: 65,
        spread: 55,
        origin: { y: 0.65 },
        colors: ['#0066cc', '#2997ff', '#1d1d1f', '#d2d2d7'],
      });

      handleNavClick('result-stage');
      showToast(`냉털 집밥 추천: ${randomPick.name}`);
      return;
    }

    const pool = filteredFoods.length > 0 ? filteredFoods : FOOD_DATABASE;
    const randomPick = pool[Math.floor(Math.random() * pool.length)];
    setSpotlightFoodId(randomPick.id);
    setIsMenuConfirmed(false);
    setCountdownSeconds(10);
    hasTriggeredTimerRef.current = false;

    confetti({
      particleCount: 65,
      spread: 55,
      origin: { y: 0.65 },
      colors: ['#0066cc', '#2997ff', '#1d1d1f', '#d2d2d7'],
    });

    handleNavClick('result-stage');
    showToast(`추천 픽: ${randomPick.name}`);
  };

  const handleShuffleSpotlight = () => {
    if (filteredFoods.length <= 1) return;
    const candidates = filteredFoods.filter((f) => f.id !== spotlightFood?.id);
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    if (next) {
      setSpotlightFoodId(next.id);
      setIsMenuConfirmed(false);
      setCountdownSeconds(10);
      hasTriggeredTimerRef.current = false;
    }
  };

  const handleShuffleHomeCook = () => {
    if (filteredHomeCookMenus.length <= 1) return;
    const candidates = filteredHomeCookMenus.filter((m) => m.id !== spotlightHomeCook?.id);
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    if (next) {
      setSpotlightHomeCookId(next.id);
      setIsHomeCookConfirmed(false);
    }
  };

  const handleUpgradeToPro = () => {
    setCurrentPlan('pro');
    localStorage.setItem('bobgorithm_plan', 'pro');
    showToast('Pro 미식가 플랜이 활성화되었습니다.');
  };

  const handleActivateBasic = () => {
    setCurrentPlan('basic');
    localStorage.setItem('bobgorithm_plan', 'basic');
    showToast('Basic 무료 플랜으로 설정되었습니다.');
  };

  // Observe whether the #result-stage section is currently in viewport
  useEffect(() => {
    const stageEl = document.getElementById('result-stage');
    if (!stageEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsStageInView(entry.isIntersecting);
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(stageEl);
    return () => observer.disconnect();
  }, [spotlightFood, diningMode]);

  // Reset timer when opening a new food detail modal
  useEffect(() => {
    if (selectedFoodDetail) {
      setIsMenuConfirmed(false);
      setCountdownSeconds(10);
      hasTriggeredTimerRef.current = false;
    }
  }, [selectedFoodDetail]);

  // 10-second indecision countdown timer when dwelling in Eat-Out Result Stage or FoodDetailModal
  const activeTimerFood = selectedFoodDetail || (diningMode === 'eatout' ? spotlightFood : null);
  const shouldTickTimer =
    (isStageInView || selectedFoodDetail !== null) &&
    diningMode === 'eatout' &&
    !timerPaused &&
    !isMenuConfirmed &&
    indecisionPopupFood === null &&
    activeTimerFood !== null &&
    !hasTriggeredTimerRef.current;

  useEffect(() => {
    if (!shouldTickTimer) return;

    const interval = window.setInterval(() => {
      setCountdownSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          hasTriggeredTimerRef.current = true;
          if (activeTimerFood) {
            setIndecisionPopupFood(activeTimerFood);
            confetti({
              particleCount: 50,
              spread: 50,
              origin: { y: 0.85 },
              colors: ['#0066cc', '#2997ff', '#1d1d1f', '#d2d2d7'],
            });
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [shouldTickTimer, activeTimerFood]);

  // Escape closes open modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsRouletteOpen(false);
        setIsTasteProfileOpen(false);
        setSelectedFoodDetail(null);
        setIndecisionPopupFood(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-white text-[#1d1d1f] flex flex-col">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-28 right-6 z-50 frosted-parchment text-[#1d1d1f] text-[13px] font-semibold px-4 py-2.5 rounded-full border border-[#e0e0e0] animate-in fade-in slide-in-from-top-2 duration-200">
          {toastMessage}
        </div>
      )}

      {/* Two-tier Apple Navigation: Black Global Nav + Frosted Parchment Sub-Nav */}
      <Header
        onNavClick={handleNavClick}
        onOpenRoulette={() => setIsRouletteOpen(true)}
        onOpenTasteProfile={() => setIsTasteProfileOpen(true)}
      />

      <main className="flex-1">
        {/* 1. Pure White Hero Tile (#ffffff) */}
        <Hero
          diningMode={diningMode}
          onChangeDiningMode={handleChangeDiningMode}
          onStartRecommend={() => handleNavClick('filter-section')}
          onActivateStomachMode={handleActivateStomachMode}
          onOpenRoulette={() => setIsRouletteOpen(true)}
          onOpenTasteProfile={() => setIsTasteProfileOpen(true)}
          onJumpToStage={() => handleNavClick('result-stage')}
        />

        {/* 2. Apple Parchment Configurator Tile (#f5f5f7) */}
        <FilterSection
          diningMode={diningMode}
          onChangeDiningMode={(mode) => handleChangeDiningMode(mode, false)}
          filters={filters}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          totalMatches={
            diningMode === 'homecook' ? filteredHomeCookMenus.length : filteredFoods.length
          }
          onQuickPickOne={handleQuickPickOne}
        />

        {/* 3. Dark Product Tile 1 (#272729): Eat-Out Recommendation Stage OR Home-Cook Recipe Stage */}
        {diningMode === 'homecook' ? (
          <HomeCookStage
            menu={spotlightHomeCook}
            totalCount={filteredHomeCookMenus.length}
            stomachFriendlyOnly={filters.stomachFriendlyOnly}
            onShuffleSpotlight={handleShuffleHomeCook}
            onSelectAlternativeMenu={(altMenu) => {
              setSpotlightHomeCookId(altMenu.id);
              setIsHomeCookConfirmed(false);
              showToast(`추천 메뉴로 전환: ${altMenu.name}`);
            }}
            onConfirmChoice={handleConfirmHomeCook}
            isConfirmed={isHomeCookConfirmed}
            isLiked={spotlightHomeCook ? likedHomeCookIds.includes(spotlightHomeCook.id) : false}
            onToggleLike={handleToggleHomeCookLike}
            onShare={(menu) => showToast(`"${menu.name}" 레시피가 클립보드에 복사되었습니다.`)}
          />
        ) : (
          <RecommendationStage
            food={spotlightFood}
            totalCount={filteredFoods.length}
            onOpenDetailModal={(food) => setSelectedFoodDetail(food)}
            onShuffleSpotlight={handleShuffleSpotlight}
            onToggleLike={handleToggleLike}
            isLiked={spotlightFood ? likedFoodIds.includes(spotlightFood.id) : false}
            onConfirmChoice={handleConfirmMenu}
            isConfirmed={isMenuConfirmed}
            countdownSeconds={countdownSeconds}
            timerPaused={timerPaused}
            onToggleTimerPause={() => setTimerPaused((p) => !p)}
          />
        )}

        {/* 4. Pure White Catalog Grid (#ffffff) */}
        {diningMode === 'homecook' ? (
          <HomeCookGrid
            menus={filteredHomeCookMenus}
            spotlightMenuId={spotlightHomeCook?.id}
            selectedFridgeIngredients={filters.fridgeIngredients}
            onSelectMenu={(menu) => {
              setSpotlightHomeCookId(menu.id);
              setIsHomeCookConfirmed(false);
            }}
            onConfirmMenu={handleConfirmHomeCook}
            likedMenuIds={likedHomeCookIds}
            onToggleLike={handleToggleHomeCookLike}
            onResetFilters={handleResetFilters}
          />
        ) : (
          <FoodGrid
            foods={filteredFoods}
            spotlightFoodId={spotlightFood?.id}
            onSelectFood={(food) => setSelectedFoodDetail(food)}
            onFocusInStage={(food) => {
              setSpotlightFoodId(food.id);
              setIsMenuConfirmed(false);
              setCountdownSeconds(10);
              hasTriggeredTimerRef.current = false;
            }}
            onToggleLike={handleToggleLike}
            likedFoodIds={likedFoodIds}
            onResetFilters={handleResetFilters}
          />
        )}

        {/* 5. Dark Product Tile 2 (#2a2a2c): Membership Pricing */}
        <PricingSection
          currentPlan={currentPlan}
          onUpgradeToPro={handleUpgradeToPro}
          onActivateBasic={handleActivateBasic}
        />

        {/* 6. Pure White Credits & Attribution Section (#ffffff) */}
        <CreditsSection />
      </main>

      {/* 6. Apple Parchment Footer (#f5f5f7) */}
      <Footer
        onNavClick={handleNavClick}
        onOpenRoulette={() => setIsRouletteOpen(true)}
        onOpenTasteProfile={() => setIsTasteProfileOpen(true)}
      />

      {/* 10-Second Indecision Timer Bottom Easter-Egg Popup */}
      <IndecisionPopup
        food={indecisionPopupFood}
        isOpen={indecisionPopupFood !== null}
        onConfirmMenu={handleConfirmMenu}
        onPickAnother={() => {
          setIndecisionPopupFood(null);
          handleShuffleSpotlight();
        }}
        onDismiss={() => {
          setIndecisionPopupFood(null);
        }}
      />

      {/* Modals */}
      <RouletteModal
        isOpen={isRouletteOpen}
        onClose={() => setIsRouletteOpen(false)}
        initialSituation={filters.situations[0] || 'all'}
        onSelectWinningFood={(food) => {
          setDiningMode('eatout');
          setSpotlightFoodId(food.id);
          setSelectedFoodDetail(food);
          showToast(`룰렛 당첨: ${food.name}`);
        }}
      />

      <TasteProfileModal
        isOpen={isTasteProfileOpen}
        onClose={() => setIsTasteProfileOpen(false)}
        onSelectFood={(food) => {
          setDiningMode('eatout');
          setSpotlightFoodId(food.id);
          setSelectedFoodDetail(food);
        }}
      />

      <FoodDetailModal
        food={selectedFoodDetail}
        isOpen={selectedFoodDetail !== null}
        onClose={() => setSelectedFoodDetail(null)}
        onToggleLike={handleToggleLike}
        onConfirmMenu={handleConfirmMenu}
        isLiked={selectedFoodDetail ? likedFoodIds.includes(selectedFoodDetail.id) : false}
      />
    </div>
  );
}
