import React, { useState, useEffect, useRef, useMemo } from 'react';
import { X, Dices, RotateCcw, Check, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { FOOD_DATABASE, FoodItem, SITUATION_OPTIONS } from '../data/foodData.ts';

interface RouletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectWinningFood: (food: FoodItem) => void;
  initialSituation?: string;
}

const SLICE_COLORS = [
  '#0066cc',
  '#1d1d1f',
  '#2997ff',
  '#3a3a3d',
  '#0071e3',
  '#555558',
  '#0055b3',
  '#272729',
  '#4a9eff',
  '#6e6e73',
];

export const RouletteModal: React.FC<RouletteModalProps> = ({
  isOpen,
  onClose,
  onSelectWinningFood,
  initialSituation = 'all',
}) => {
  const [selectedSituation, setSelectedSituation] = useState<string>(initialSituation);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<FoodItem | null>(null);
  const [winningIndex, setWinningIndex] = useState<number | null>(null);
  const [winnerImgError, setWinnerImgError] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const winnerCardRef = useRef<HTMLDivElement | null>(null);
  const rotationRef = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen && initialSituation && initialSituation !== 'all') {
      setSelectedSituation(initialSituation);
    }
  }, [isOpen, initialSituation]);

  useEffect(() => {
    setWinnerImgError(false);
    if (winner && winnerCardRef.current) {
      setTimeout(() => {
        winnerCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }
  }, [winner]);

  const currentPool: FoodItem[] = useMemo(() => {
    let baseList =
      selectedSituation === 'all'
        ? [...FOOD_DATABASE]
        : FOOD_DATABASE.filter((f) => f.situation.includes(selectedSituation as any));

    if (baseList.length < 4) {
      baseList = [...FOOD_DATABASE];
    }

    if (shuffleSeed > 0) {
      baseList = [...baseList].sort(() => Math.random() - 0.5);
    }

    return baseList.slice(0, 10);
  }, [selectedSituation, shuffleSeed]);

  const getIndexUnderNeedle = (currentRot: number, poolLength: number): number => {
    if (poolLength === 0) return 0;
    const sliceAngle = (2 * Math.PI) / poolLength;
    const needleWorld = -Math.PI / 2;
    const needleLocal =
      ((needleWorld - currentRot) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    return Math.floor(needleLocal / sliceAngle) % poolLength;
  };

  const drawWheel = (currentRotation: number, highlightIdx: number | null = null) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = width / 2 - 14;
    const numSlices = currentPool.length;
    if (numSlices === 0) return;
    const sliceAngle = (2 * Math.PI) / numSlices;

    ctx.clearRect(0, 0, width, height);

    // Outer subtle parchment ring
    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius + 8, 0, 2 * Math.PI);
    ctx.fillStyle = '#f5f5f7';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#e0e0e0';
    ctx.stroke();
    ctx.restore();

    // Wheel slices rotated by currentRotation
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(currentRotation);

    currentPool.forEach((item, index) => {
      const startAngle = index * sliceAngle;
      const endAngle = startAngle + sliceAngle;
      const isHighlighted = highlightIdx === index;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, startAngle, endAngle);
      ctx.closePath();

      ctx.fillStyle = isHighlighted
        ? '#0071e3'
        : SLICE_COLORS[index % SLICE_COLORS.length];
      ctx.fill();

      ctx.lineWidth = isHighlighted ? 3 : 1.5;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Text inside slice
      ctx.save();
      ctx.rotate(startAngle + sliceAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 13px "SF Pro Text", Inter, Pretendard, sans-serif';

      const shortName = item.brandName.replace(/\s*\(.*?\)/g, '').slice(0, 9);
      ctx.fillText(shortName, radius - 18, 4.5);
      ctx.restore();
    });

    ctx.restore();

    // Center Hub
    ctx.beginPath();
    ctx.arc(centerX, centerY, 26, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#0066cc';
    ctx.stroke();

    ctx.fillStyle = '#1d1d1f';
    ctx.font = '600 11px "SF Pro Text", Inter, Pretendard, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PICK', centerX, centerY);
  };

  useEffect(() => {
    if (isOpen) {
      drawWheel(rotationRef.current, winningIndex);
    }
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isOpen, currentPool, winningIndex]);

  const handleSpin = () => {
    if (isSpinning || currentPool.length === 0) return;

    setIsSpinning(true);
    setWinner(null);
    setWinningIndex(null);

    const numSlices = currentPool.length;
    const sliceAngle = (2 * Math.PI) / numSlices;
    const chosenWinnerIndex = Math.floor(Math.random() * numSlices);

    const sliceCenterAngle = (chosenWinnerIndex + 0.5) * sliceAngle;
    const targetBaseRotation = -Math.PI / 2 - sliceCenterAngle;
    const fullSpins = (6 + Math.floor(Math.random() * 3)) * 2 * Math.PI;

    const currentRot = rotationRef.current;
    const currentNormalized =
      ((currentRot % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    const targetNormalized =
      ((targetBaseRotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

    let diff = targetNormalized - currentNormalized;
    if (diff <= 0) diff += 2 * Math.PI;

    const finalTargetRotation = currentRot + fullSpins + diff;
    const duration = 4200;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = currentRot + (finalTargetRotation - currentRot) * easeOut;
      rotationRef.current = current;

      drawWheel(current, null);

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);
        const verifiedIndex = getIndexUnderNeedle(finalTargetRotation, numSlices);
        setWinningIndex(verifiedIndex);
        const wonItem = currentPool[verifiedIndex];
        setWinner(wonItem);

        drawWheel(finalTargetRotation, verifiedIndex);

        confetti({
          particleCount: 100,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#0066cc', '#2997ff', '#1d1d1f', '#d2d2d7'],
        });
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/55 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="min-h-full flex items-center justify-center p-4">
        <div className="relative w-full max-w-lg bg-white rounded-[18px] border border-[#e0e0e0] max-h-[92vh] flex flex-col overflow-hidden">
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="룰렛 닫기"
            className="btn-press absolute top-4 right-4 z-30 w-8 h-8 rounded-full flex items-center justify-center text-[#555558] hover:text-[#1d1d1f] bg-[#f5f5f7] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Scrollable Interior */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 sm:p-8">
            {/* Modal Header */}
            <div className="text-center mb-4">
              <p className="text-[12px] font-semibold text-[#0066cc] mb-1">
                정밀 100% 매칭 룰렛
              </p>
              <h3 className="font-display text-[26px] font-semibold text-[#1d1d1f] tracking-[0.196px]">
                오늘의 운명 결정 룰렛
              </h3>
              <p className="text-[13px] text-[#7a7a7a] mt-1">
                상황을 선택하고 돌리면 화살표가 가리키는 정확한 메뉴가 당첨됩니다.
              </p>
            </div>

            {/* Situation Selector Bar */}
            <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3 justify-start no-scrollbar">
              <button
                type="button"
                onClick={() => {
                  if (isSpinning) return;
                  setSelectedSituation('all');
                  setWinner(null);
                  setWinningIndex(null);
                }}
                disabled={isSpinning}
                className={`btn-press px-3.5 py-1.5 rounded-full text-[12px] cursor-pointer shrink-0 ${
                  selectedSituation === 'all'
                    ? 'bg-[#0066cc] text-white font-semibold'
                    : 'bg-[#f5f5f7] text-[#333333] hover:text-[#1d1d1f] font-normal'
                }`}
              >
                전체 베스트
              </button>
              {SITUATION_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    if (isSpinning) return;
                    setSelectedSituation(opt.id);
                    setWinner(null);
                    setWinningIndex(null);
                  }}
                  disabled={isSpinning}
                  className={`btn-press px-3.5 py-1.5 rounded-full text-[12px] cursor-pointer shrink-0 flex items-center gap-1 ${
                    selectedSituation === opt.id
                      ? 'bg-[#0066cc] text-white font-semibold'
                      : 'bg-[#f5f5f7] text-[#333333] hover:text-[#1d1d1f] font-normal'
                  }`}
                >
                  <span>{opt.icon}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>

            {/* Status text & shuffle button */}
            <div className="flex items-center justify-center gap-2.5 text-[12px] text-[#7a7a7a] mb-4">
              <span>
                회전판 후보:{' '}
                <strong className="text-[#1d1d1f] font-semibold tabular-nums">
                  {currentPool.length}개
                </strong>{' '}
                브랜드
              </span>
              <button
                type="button"
                onClick={() => {
                  if (isSpinning) return;
                  setShuffleSeed((s) => s + 1);
                  setWinner(null);
                  setWinningIndex(null);
                }}
                disabled={isSpinning}
                className="btn-press px-2.5 py-1 rounded-full bg-[#f5f5f7] hover:bg-[#e5e5e7] text-[#0066cc] font-semibold border border-[#e0e0e0] cursor-pointer flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>후보 새로 섞기</span>
              </button>
            </div>

            {/* Wheel & Needle Container */}
            <div className="relative flex flex-col items-center justify-center my-2">
              {/* Top Indicator Triangle */}
              <div className="absolute -top-2.5 z-20 flex flex-col items-center pointer-events-none">
                <div className="w-0 h-0 border-x-[10px] border-x-transparent border-t-[20px] border-t-[#0066cc]" />
              </div>

              {/* Canvas Wheel */}
              <canvas
                ref={canvasRef}
                width={340}
                height={340}
                className="w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] rounded-full product-surface-shadow"
              />
            </div>

            {/* Winner Announcement (with immediate food photo) or Spin CTA */}
            <div ref={winnerCardRef} className="mt-5">
              {winner ? (
                <div className="p-4 sm:p-5 rounded-[16px] bg-[#f5f5f7] border border-[#e0e0e0] animate-in zoom-in-95 duration-200 space-y-3.5">
                  <div className="text-center">
                    <div className="text-[12px] font-semibold text-[#0066cc] mb-1 flex items-center justify-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>오늘의 추천 메뉴 당첨</span>
                    </div>
                  </div>

                  {/* Immediate Winner Photo */}
                  <div className="w-full">
                    {!winnerImgError ? (
                      <img
                        src={winner.image}
                        alt={winner.name}
                        referrerPolicy="no-referrer"
                        onError={() => setWinnerImgError(true)}
                        className="w-full h-44 sm:h-48 object-cover rounded-[12px] product-surface-shadow"
                      />
                    ) : (
                      <div className="w-full h-44 sm:h-48 rounded-[12px] bg-white border border-[#e0e0e0] flex items-center justify-center p-4 text-center text-[#1d1d1f]">
                        <span className="font-semibold text-[15px]">{winner.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="text-center">
                    <div className="text-[12px] text-[#7a7a7a] mb-1 tabular-nums">
                      <span className="font-semibold text-[#1d1d1f]">{winner.brandName}</span>
                      {' · '}
                      <span>{winner.category}</span>
                      {' · '}
                      <span>₩{winner.avgPrice.toLocaleString()}</span>
                    </div>
                    <h4 className="font-display text-[20px] sm:text-[22px] font-semibold text-[#1d1d1f] mb-1 leading-snug">
                      {winner.name}
                    </h4>
                    <p className="text-[13px] text-[#555558] leading-[1.47] break-keep">
                      {winner.whyRecommended}
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleSpin}
                      className="btn-press px-4 py-2 rounded-[11px] bg-[#fafafc] border-[3px] border-[#f0f0f0] hover:border-[#d2d2d7] text-[#1d1d1f] text-[13px] font-normal flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>다시 돌리기</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectWinningFood(winner);
                        onClose();
                      }}
                      className="btn-press px-5 py-2 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13px] font-normal flex items-center gap-1.5 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>이 메뉴로 결정하기</span>
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleSpin}
                  disabled={isSpinning}
                  className={`btn-press w-full py-3.5 rounded-full text-[15px] font-normal flex items-center justify-center gap-2 cursor-pointer ${
                    isSpinning
                      ? 'bg-[#e5e5e7] text-[#7a7a7a] cursor-not-allowed'
                      : 'bg-[#0066cc] hover:bg-[#0071e3] text-white'
                  }`}
                >
                  <Dices className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
                  <span>{isSpinning ? '정밀 회전 중...' : '룰렛 돌리기'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
