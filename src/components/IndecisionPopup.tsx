import React from 'react';
import { Timer, Check, Shuffle, X } from 'lucide-react';
import { FoodItem } from '../data/foodData.ts';

interface IndecisionPopupProps {
  food: FoodItem | null;
  isOpen: boolean;
  onConfirmMenu: (food: FoodItem) => void;
  onPickAnother: () => void;
  onDismiss: () => void;
}

export const IndecisionPopup: React.FC<IndecisionPopupProps> = ({
  food,
  isOpen,
  onConfirmMenu,
  onPickAnother,
  onDismiss,
}) => {
  if (!isOpen || !food) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="결정 장애 탈출 메뉴 강제 확정 알림"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 sm:max-w-md frosted-parchment text-[#1d1d1f] rounded-[18px] border border-[#e0e0e0] p-5 animate-in fade-in slide-in-from-bottom-4 duration-200"
    >
      <button
        type="button"
        onClick={onDismiss}
        aria-label="알림 닫기"
        className="btn-press absolute top-3.5 right-3.5 p-1.5 rounded-full text-[#7a7a7a] hover:text-[#1d1d1f] hover:bg-black/5 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex items-start gap-3.5 pr-6">
        <div className="w-10 h-10 rounded-full bg-[#0066cc]/10 border border-[#0066cc]/25 flex items-center justify-center shrink-0 text-[#0066cc]">
          <Timer className="w-5 h-5" />
        </div>

        <div className="min-w-0">
          <div className="text-[12px] font-semibold text-[#0066cc] mb-1">
            10초 고민 타이머 발동
          </div>
          <p className="text-[14px] sm:text-[15px] font-semibold leading-snug text-[#1d1d1f] break-keep">
            고민이 길어지네요! 오늘은 실패 없는{' '}
            <span className="text-[#0066cc] underline decoration-[#0066cc]/50 underline-offset-4">
              [{food.name}]
            </span>
            (으)로 강제 집행합니다!
          </p>
          <p className="text-[12px] text-[#555558] mt-1.5 tabular-nums">
            {food.portionDesc} · ₩{food.avgPrice.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="mt-4 pt-3.5 border-t border-[#e0e0e0] flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={onPickAnother}
          className="btn-press px-3.5 py-2 rounded-[11px] bg-[#fafafc] border-[3px] border-[#f0f0f0] hover:border-[#d2d2d7] text-[12px] font-normal text-[#1d1d1f] flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <Shuffle className="w-3.5 h-3.5 text-[#0066cc]" />
          <span>다른 메뉴로 다시 뽑기</span>
        </button>

        <button
          type="button"
          onClick={() => onConfirmMenu(food)}
          className="btn-press px-4 py-2 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[12px] font-normal flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <Check className="w-3.5 h-3.5" />
          <span>네, 이걸로 확정!</span>
        </button>
      </div>
    </div>
  );
};
