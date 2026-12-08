import React, { useState } from 'react';
import { SCHOOL_CONFIG } from '../config/school';
import { useEco } from '../context/EcoContext';
import { StatsPeriod, WasteGroupId } from '../types/eco';

const GROUP_META: { id: WasteGroupId; label: string; color: string }[] = [
  { id: 'nhua-kim-loai', label: 'Nhựa và kim loại', color: '#F59E0B' },
  { id: 'giay-bia', label: 'Giấy và bìa', color: '#3B82F6' },
  { id: 'huu-co', label: 'Hữu cơ', color: '#10B981' },
  { id: 'nguy-hai', label: 'Pin và rác nguy hại', color: '#F43F5E' },
];

export function StatisticsScreen() {
  const { state } = useEco();
  const [period, setPeriod] = useState<StatsPeriod>('week');
  const [hoveredPointIdx, setHoveredPointIdx] = useState<number | null>(null);

  const weekAccuracy = Math.round((state.correctScans / Math.max(1, state.totalScans)) * 100);
  const monthTotalScans = 118 + state.todayAddedScans;
  const monthCorrectScans = 109 + state.todayAddedScans;
  const monthAccuracy = Math.round((monthCorrectScans / monthTotalScans) * 100);
  const monthEco = 980 + state.todayAddedEco;

  const schoolTotalScans = 3420 + state.todayAddedScans;
  const schoolCorrectScans = 3112 + state.todayAddedScans;
  const schoolAccuracy = Math.round((schoolCorrectScans / schoolTotalScans) * 100);
  const schoolEco = 28450 + state.todayAddedEco;

  const summary =
    period === 'week'
      ? {
          scans: state.totalScans,
          accuracy: weekAccuracy,
          eco: state.totalEarnedEco,
          periodLabel: 'Tuần này (Thứ 2 – Chủ nhật)',
        }
      : period === 'month'
        ? {
            scans: monthTotalScans,
            accuracy: monthAccuracy,
            eco: monthEco,
            periodLabel: 'Tháng 12/2026',
          }
        : {
            scans: schoolTotalScans,
            accuracy: schoolAccuracy,
            eco: schoolEco,
            periodLabel: `Toàn ${SCHOOL_CONFIG.schoolName}`,
          };

  const groupValues: Record<WasteGroupId, number> =
    period === 'week'
      ? state.wasteGroupCounts
      : period === 'month'
        ? {
            'nhua-kim-loai': 48 + Math.max(0, state.wasteGroupCounts['nhua-kim-loai'] - 14),
            'giay-bia': 37 + Math.max(0, state.wasteGroupCounts['giay-bia'] - 10),
            'huu-co': 25 + Math.max(0, state.wasteGroupCounts['huu-co'] - 6),
            'nguy-hai': 8 + Math.max(0, state.wasteGroupCounts['nguy-hai'] - 2),
          }
        : {
            'nhua-kim-loai': 1420 + Math.max(0, state.wasteGroupCounts['nhua-kim-loai'] - 14),
            'giay-bia': 1060 + Math.max(0, state.wasteGroupCounts['giay-bia'] - 10),
            'huu-co': 730 + Math.max(0, state.wasteGroupCounts['huu-co'] - 6),
            'nguy-hai': 210 + Math.max(0, state.wasteGroupCounts['nguy-hai'] - 2),
          };

  const totalGroupCount = Object.values(groupValues).reduce((acc, val) => acc + val, 0);

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let runningOffset = 0;
  const donutSegments = GROUP_META.map((g) => {
    const val = groupValues[g.id];
    const ratio = totalGroupCount > 0 ? val / totalGroupCount : 0;
    const dashLength = ratio * circumference;
    const offset = runningOffset;
    runningOffset += dashLength;
    return {
      ...g,
      value: val,
      percent: Math.round(ratio * 100),
      dashArray: `${dashLength} ${circumference - dashLength}`,
      dashOffset: -offset,
    };
  });

  const lineSeries =
    period === 'week'
      ? [
          { label: 'Thứ 2', value: 4 },
          { label: 'Thứ 3', value: 5 },
          { label: 'Thứ 4', value: 4 },
          { label: 'Thứ 5', value: 6 },
          { label: 'Thứ 6', value: 5 },
          { label: 'Thứ 7', value: 4 },
          { label: 'CN', value: 4 + state.todayAddedScans },
        ]
      : period === 'month'
        ? [
            { label: 'Tuần 1', value: 24 },
            { label: 'Tuần 2', value: 29 },
            { label: 'Tuần 3', value: 33 },
            { label: 'Tuần 4', value: 32 + state.todayAddedScans },
          ]
        : [
            { label: 'Tháng 9', value: 740 },
            { label: 'Tháng 10', value: 860 },
            { label: 'Tháng 11', value: 910 },
            { label: 'Tháng 12', value: 910 + state.todayAddedScans },
          ];

  const maxLineVal = Math.max(...lineSeries.map((p) => p.value), 10);
  const svgW = 460;
  const svgH = 210;
  const padL = 38;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const points = lineSeries.map((pt, i) => {
    const x =
      lineSeries.length === 1
        ? padL + plotW / 2
        : padL + (i / (lineSeries.length - 1)) * plotW;
    const y = padT + plotH - (pt.value / (maxLineVal * 1.15)) * plotH;
    return { ...pt, x, y };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath =
    points.length > 0
      ? `M ${points[0].x},${padT + plotH} L ${points
          .map((p) => `${p.x},${p.y}`)
          .join(' L ')} L ${points[points.length - 1].x},${padT + plotH} Z`
      : '';

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#DCECE1] bg-white p-5 shadow-xs sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-[#112A1F]">Thống kê phân loại rác</h2>
          <p className="mt-0.5 text-xs text-[#546B5F]">Kỳ dữ liệu: {summary.periodLabel}</p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-xl bg-[#ECF6EF] p-1 self-start sm:self-auto">
          {(
            [
              { id: 'week', label: 'Tuần' },
              { id: 'month', label: 'Tháng' },
              { id: 'school', label: 'Toàn trường' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setPeriod(f.id);
                setHoveredPointIdx(null);
              }}
              className={`min-h-[36px] rounded-lg px-4 py-1.5 text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                period === f.id
                  ? 'bg-[#0B9850] text-white shadow-xs'
                  : 'text-[#395547] hover:text-[#0B8A49]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Colorful Accent Metric Cards */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#CBEFD8] bg-gradient-to-br from-white to-[#EFFBF3] p-5 shadow-xs">
          <p className="text-sm font-medium text-[#4F6B5D]">Số lượt phân loại</p>
          <p className="mt-2 tabular-nums text-3xl font-bold text-[#112A1F]">
            {summary.scans.toLocaleString('vi-VN')} lượt
          </p>
          <p className="mt-1 text-xs text-[#546B5F]">Cập nhật theo thời gian thực</p>
        </div>

        <div className="rounded-2xl border border-[#CBEFD8] bg-gradient-to-br from-white to-[#ECFDF5] p-5 shadow-xs">
          <p className="text-sm font-medium text-[#4F6B5D]">Tỷ lệ phân loại đúng</p>
          <p className="mt-2 tabular-nums text-3xl font-bold text-[#0A8A4B]">
            {summary.accuracy}% đúng
          </p>
          <p className="mt-1 text-xs text-[#546B5F]">Độ chính xác bỏ đúng thùng quy định</p>
        </div>

        <div className="eco-mission-gradient rounded-2xl border border-[#FDE08A] p-5 shadow-xs">
          <p className="text-sm font-medium text-[#6B5A2C]">Điểm ECO tích lũy</p>
          <p className="mt-2 tabular-nums text-3xl font-bold text-[#D97706]">
            {summary.eco.toLocaleString('vi-VN')} ECO
          </p>
          <p className="mt-1 text-xs text-[#736236]">Tổng điểm tích lũy trong kỳ đã chọn</p>
        </div>
      </section>

      {/* Charts Grid */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#DCECE1] bg-white p-6 shadow-xs lg:col-span-5">
          <h3 className="text-base font-bold text-[#112A1F]">Tỷ trọng theo nhóm rác</h3>
          <p className="mt-0.5 text-xs text-[#546B5F]">Phân bổ các lượt phân loại hợp lệ</p>

          <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row lg:flex-col xl:flex-row">
            <div className="relative flex h-40 w-40 shrink-0 items-center justify-center">
              <svg viewBox="0 0 150 150" className="h-full w-full -rotate-90" role="img" aria-label="Biểu đồ vòng theo nhóm rác">
                <circle
                  cx="75"
                  cy="75"
                  r={radius}
                  fill="none"
                  stroke="#ECF5EE"
                  strokeWidth="18"
                />
                {donutSegments.map((seg) => (
                  <circle
                    key={seg.id}
                    cx="75"
                    cy="75"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="18"
                    strokeDasharray={seg.dashArray}
                    strokeDashoffset={seg.dashOffset}
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="tabular-nums text-xl font-bold text-[#112A1F]">
                  {totalGroupCount.toLocaleString('vi-VN')}
                </span>
                <span className="text-[11px] text-[#546B5F]">lượt</span>
              </div>
            </div>

            <div className="w-full space-y-2.5">
              {donutSegments.map((seg) => (
                <div key={seg.id} className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className="h-3 w-3 shrink-0 rounded-sm"
                      style={{ backgroundColor: seg.color }}
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium text-[#2A4437]">{seg.label}</span>
                  </div>
                  <span className="tabular-nums font-bold text-[#112A1F] whitespace-nowrap">
                    {seg.value.toLocaleString('vi-VN')} ({seg.percent}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#DCECE1] bg-white p-6 shadow-xs lg:col-span-7">
          <div>
            <h3 className="text-base font-bold text-[#112A1F]">Biểu đồ lượt phân loại theo thời gian</h3>
            <p className="mt-0.5 text-xs text-[#546B5F]">
              {hoveredPointIdx !== null
                ? `${points[hoveredPointIdx].label}: ${points[hoveredPointIdx].value.toLocaleString('vi-VN')} lượt`
                : 'Di chuột hoặc chạm vào từng điểm để xem số lượt chi tiết'}
            </p>
          </div>

          <div className="mt-4 w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="h-56 w-full min-w-[340px]"
              role="img"
              aria-label="Biểu đồ đường theo thời gian"
            >
              {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
                const y = padT + plotH * (1 - t);
                const val = Math.round(maxLineVal * 1.15 * t);
                return (
                  <g key={idx}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={svgW - padR}
                      y2={y}
                      stroke="#E9F2EB"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-[#5E776A] text-[10px] tabular-nums"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {areaPath && <path d={areaPath} fill="#10B981" fillOpacity="0.16" />}

              <polyline
                fill="none"
                stroke="#0B9850"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
                points={polylinePoints}
              />

              {points.map((p, idx) => {
                const isHovered = hoveredPointIdx === idx;
                return (
                  <g
                    key={p.label}
                    onMouseEnter={() => setHoveredPointIdx(idx)}
                    onMouseLeave={() => setHoveredPointIdx(null)}
                    onClick={() => setHoveredPointIdx(idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isHovered ? 6 : 4.5}
                      fill={isHovered ? '#F59E0B' : '#FFFFFF'}
                      stroke="#0B9850"
                      strokeWidth="2.5"
                    />
                    <text
                      x={p.x}
                      y={svgH - 10}
                      textAnchor="middle"
                      className="fill-[#4F6B5D] text-[11px] font-medium"
                    >
                      {p.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}
