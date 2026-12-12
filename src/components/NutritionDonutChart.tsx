import React, { useState } from 'react';
import { Activity, Info } from 'lucide-react';

interface NutritionDonutChartProps {
  calories: number;
  macros: {
    carbs: number;
    protein: number;
    fat: number;
  };
  portionDesc: string;
}

type MacroKey = 'carbs' | 'protein' | 'fat';

export const NutritionDonutChart: React.FC<NutritionDonutChartProps> = ({
  calories,
  macros,
  portionDesc,
}) => {
  const [hoveredMacro, setHoveredMacro] = useState<MacroKey | null>(null);

  const carbsKcal = macros.carbs * 4;
  const proteinKcal = macros.protein * 4;
  const fatKcal = macros.fat * 9;
  const totalMacroKcal = carbsKcal + proteinKcal + fatKcal || 1;

  const carbsPct = Math.round((carbsKcal / totalMacroKcal) * 100);
  const proteinPct = Math.round((proteinKcal / totalMacroKcal) * 100);
  const fatPct = Math.max(0, 100 - carbsPct - proteinPct);

  const dailyCaloriePct = Math.round((calories / 2000) * 100);

  const segments: {
    key: MacroKey;
    label: string;
    grams: number;
    kcal: number;
    pct: number;
    color: string;
    textColor: string;
  }[] = [
    {
      key: 'carbs',
      label: '탄수화물',
      grams: macros.carbs,
      kcal: carbsKcal,
      pct: carbsPct,
      color: '#0066cc',
      textColor: '#0066cc',
    },
    {
      key: 'protein',
      label: '단백질',
      grams: macros.protein,
      kcal: proteinKcal,
      pct: proteinPct,
      color: '#1d1d1f',
      textColor: '#1d1d1f',
    },
    {
      key: 'fat',
      label: '지방',
      grams: macros.fat,
      kcal: fatKcal,
      pct: fatPct,
      color: '#86868b',
      textColor: '#555558',
    },
  ];

  // Health insight label based on macro ratio
  const getHealthInsight = () => {
    if (proteinPct >= 25 && calories <= 600) {
      return {
        tag: '고단백 · 클린 식단',
        desc: '단백질 비중이 높고 열량이 적당해 운동 전후나 식단 관리에 좋습니다.',
      };
    }
    if (proteinPct >= 22) {
      return {
        tag: '단백질 풍부한 든든한 한 끼',
        desc: '포만감을 오래 유지해주는 단백질이 넉넉하게 포함되어 있습니다.',
      };
    }
    if (fatPct >= 48) {
      return {
        tag: '풍미 · 고열량 주의',
        desc: '지방 비중이 높은 편이므로 채소나 깔끔한 차를 곁들이면 균형이 좋습니다.',
      };
    }
    if (carbsPct >= 55) {
      return {
        tag: '빠른 에너지 충전',
        desc: '활동량이 많은 날 에너지를 빠르게 보충하기 좋은 탄수화물 중심 메뉴입니다.',
      };
    }
    return {
      tag: '탄단지 균형 식단',
      desc: '탄수화물, 단백질, 지방이 고르게 어우러진 무난한 영양 구성입니다.',
    };
  };

  const insight = getHealthInsight();

  // SVG Donut Geometry
  const size = 164;
  const strokeWidth = 22;
  const center = size / 2;
  const radius = center - strokeWidth / 2 - 4;
  const circumference = 2 * Math.PI * radius;

  // Compute dash offsets for each segment (starting from 12 o'clock)
  let cumulativePct = 0;
  const arcs = segments.map((seg) => {
    const startPct = cumulativePct;
    cumulativePct += seg.pct;
    const gap = seg.pct > 2 ? 1.2 : 0;
    const drawPct = Math.max(0, seg.pct - gap);
    const dashLength = (drawPct / 100) * circumference;
    const dashOffset = -((startPct / 100) * circumference);

    return {
      ...seg,
      dashLength,
      dashOffset,
    };
  });

  const activeSegment = hoveredMacro
    ? segments.find((s) => s.key === hoveredMacro)
    : null;

  return (
    <div className="bg-[#f5f5f7] rounded-[18px] p-5 border border-[#e0e0e0]">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#1d1d1f]">
          <Activity className="w-4 h-4 text-[#0066cc]" />
          <span>영양 성분 & 탄단지 비율</span>
        </div>
        <span className="text-[12px] font-normal text-[#7a7a7a]">
          {portionDesc} 기준 · 일일 권장(2,000kcal)의{' '}
          <strong className="font-semibold text-[#0066cc] tabular-nums">{dailyCaloriePct}%</strong>
        </span>
      </div>

      {/* Main Content: Donut Chart + Macro Breakdown Cards */}
      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Interactive SVG Donut Chart */}
        <div className="relative shrink-0 flex items-center justify-center">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="transform -rotate-90 overflow-visible"
            role="img"
            aria-label={`총 ${calories}kcal: 탄수화물 ${carbsPct}%, 단백질 ${proteinPct}%, 지방 ${fatPct}%`}
          >
            {/* Background track */}
            <circle
              cx={center}
              cy={center}
              r={radius}
              fill="transparent"
              stroke="#e0e0e0"
              strokeWidth={strokeWidth}
            />

            {/* Macro Arcs */}
            {arcs.map((arc) => {
              const isHovered = hoveredMacro === arc.key;
              const isDimmed = hoveredMacro !== null && !isHovered;

              return (
                <circle
                  key={arc.key}
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="transparent"
                  stroke={arc.color}
                  strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                  strokeDasharray={`${arc.dashLength} ${circumference}`}
                  strokeDashoffset={arc.dashOffset}
                  strokeLinecap="round"
                  className="transition-all duration-200 cursor-pointer"
                  style={{ opacity: isDimmed ? 0.35 : 1 }}
                  onMouseEnter={() => setHoveredMacro(arc.key)}
                  onMouseLeave={() => setHoveredMacro(null)}
                  onClick={() =>
                    setHoveredMacro((prev) => (prev === arc.key ? null : arc.key))
                  }
                />
              );
            })}
          </svg>

          {/* Center Label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
            {activeSegment ? (
              <>
                <span className="text-[11px] font-semibold text-[#7a7a7a]">
                  {activeSegment.label}
                </span>
                <span
                  className="text-[24px] font-semibold tabular-nums leading-tight"
                  style={{ color: activeSegment.color }}
                >
                  {activeSegment.pct}%
                </span>
                <span className="text-[11px] font-normal text-[#555558] tabular-nums">
                  {activeSegment.grams}g ({activeSegment.kcal}kcal)
                </span>
              </>
            ) : (
              <>
                <span className="text-[11px] font-normal text-[#7a7a7a]">
                  총 열량
                </span>
                <span className="text-[24px] font-semibold text-[#1d1d1f] tabular-nums leading-tight">
                  {calories}
                </span>
                <span className="text-[11px] font-semibold text-[#0066cc]">kcal</span>
              </>
            )}
          </div>
        </div>

        {/* Right Side: Interactive Macro Cards */}
        <div className="flex-1 w-full space-y-2.5">
          {segments.map((seg) => {
            const isHovered = hoveredMacro === seg.key;
            return (
              <div
                key={seg.key}
                onMouseEnter={() => setHoveredMacro(seg.key)}
                onMouseLeave={() => setHoveredMacro(null)}
                onClick={() =>
                  setHoveredMacro((prev) => (prev === seg.key ? null : seg.key))
                }
                className={`flex items-center justify-between p-3 rounded-[12px] border transition-colors cursor-pointer ${
                  isHovered
                    ? 'bg-white border-2 border-[#0071e3]'
                    : 'bg-white border-[#e0e0e0] hover:border-[#86868b]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: seg.color }}
                  />
                  <div>
                    <div className="text-[13px] font-semibold text-[#1d1d1f]">
                      {seg.label}
                    </div>
                    <div className="text-[11px] text-[#7a7a7a] tabular-nums">
                      {seg.kcal} kcal 기여
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[14px] font-semibold text-[#1d1d1f] tabular-nums">
                    {seg.grams}g
                  </div>
                  <div
                    className="text-[11px] font-semibold tabular-nums"
                    style={{ color: seg.textColor }}
                  >
                    열량 비율 {seg.pct}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actionable Health Note */}
      <div className="mt-4 pt-3 border-t border-[#e0e0e0] flex items-start gap-2 text-[12px] text-[#555558]">
        <Info className="w-3.5 h-3.5 text-[#0066cc] shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-[#1d1d1f] mr-1.5">[{insight.tag}]</span>
          <span>{insight.desc}</span>
        </div>
      </div>
    </div>
  );
};
