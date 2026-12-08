import React, { useState } from 'react';
import { Medal } from 'lucide-react';
import { SCHOOL_CONFIG } from '../config/school';
import { useEco } from '../context/EcoContext';

type LeaderboardTab = 'personal' | 'class' | 'grade';

interface RankRow {
  id: string;
  name: string;
  meta: string;
  score: number;
  unit: string;
  isCurrent: boolean;
}

export function LeaderboardScreen() {
  const { state } = useEco();
  const [tab, setTab] = useState<LeaderboardTab>('class');

  const personalRows: RankRow[] = [
    { id: 'p1', name: 'Sóc Nâu 7A', meta: 'Khối 7', score: 310, unit: 'ECO', isCurrent: false },
    { id: 'p2', name: 'Lá Xanh 6B', meta: 'Khối 6', score: 280, unit: 'ECO', isCurrent: false },
    {
      id: 'p-me',
      name: `${SCHOOL_CONFIG.studentAlias} (Bạn)`,
      meta: `Lớp ${SCHOOL_CONFIG.className}`,
      score: state.totalEarnedEco,
      unit: 'ECO',
      isCurrent: true,
    },
    { id: 'p4', name: 'Tre Nhỏ 6A', meta: 'Lớp 6A', score: 225, unit: 'ECO', isCurrent: false },
    { id: 'p5', name: 'Nắng Mai 8B', meta: 'Khối 8', score: 205, unit: 'ECO', isCurrent: false },
    { id: 'p6', name: 'Giọt Sương 6C', meta: 'Lớp 6C', score: 190, unit: 'ECO', isCurrent: false },
  ].sort((a, b) => b.score - a.score);

  const classRows: RankRow[] = [
    {
      id: 'c-6a',
      name: 'Lớp 6A',
      meta: `Cây lớp ${state.classTreeProgress}%`,
      score: state.class6AScore,
      unit: 'điểm',
      isCurrent: true,
    },
    { id: 'c-6b', name: 'Lớp 6B', meta: 'Cây lớp 64%', score: 2320, unit: 'điểm', isCurrent: false },
    { id: 'c-6c', name: 'Lớp 6C', meta: 'Cây lớp 60%', score: 2180, unit: 'điểm', isCurrent: false },
    { id: 'c-7a', name: 'Lớp 7A', meta: 'Cây lớp 57%', score: 2090, unit: 'điểm', isCurrent: false },
    { id: 'c-8a', name: 'Lớp 8A', meta: 'Cây lớp 52%', score: 1940, unit: 'điểm', isCurrent: false },
  ].sort((a, b) => b.score - a.score);

  const grade6Delta = state.class6AScore - 2450;
  const gradeRows: RankRow[] = [
    {
      id: 'g-6',
      name: 'Khối 6',
      meta: 'Gồm lớp 6A, 6B, 6C',
      score: 6950 + grade6Delta,
      unit: 'điểm',
      isCurrent: true,
    },
    { id: 'g-7', name: 'Khối 7', meta: 'Gồm lớp 7A, 7B, 7C', score: 6410, unit: 'điểm', isCurrent: false },
    { id: 'g-8', name: 'Khối 8', meta: 'Gồm lớp 8A, 8B, 8C', score: 5880, unit: 'điểm', isCurrent: false },
    { id: 'g-9', name: 'Khối 9', meta: 'Gồm lớp 9A, 9B, 9C', score: 5320, unit: 'điểm', isCurrent: false },
  ].sort((a, b) => b.score - a.score);

  const activeRows = tab === 'personal' ? personalRows : tab === 'class' ? classRows : gradeRows;
  const topThree = activeRows.slice(0, 3);

  const podiumStyles = [
    'border-[#FCD34D] bg-gradient-to-br from-[#FFFDF2] to-[#FEF3C7]',
    'border-[#CBEFD8] bg-gradient-to-br from-[#FFFFFF] to-[#ECFBF1]',
    'border-[#FED7AA] bg-gradient-to-br from-[#FFFFFF] to-[#FFF7ED]',
  ];

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#DCECE1] bg-white p-5 shadow-xs sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-[#112A1F]">
            Bảng xếp hạng sống xanh · {SCHOOL_CONFIG.schoolName}
          </h2>
          <p className="mt-0.5 text-xs text-[#546B5F]">
            {tab === 'personal'
              ? 'Hiển thị bí danh học sinh để bảo vệ thông tin cá nhân'
              : tab === 'class'
                ? 'Điểm thi đua cập nhật đồng bộ theo từng lượt phân loại của lớp'
                : 'Tổng hợp điểm tích lũy theo từng khối lớp trong trường'}
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-xl bg-[#ECF6EF] p-1 self-start sm:self-auto">
          {(
            [
              { id: 'personal', label: 'Cá nhân' },
              { id: 'class', label: 'Lớp' },
              { id: 'grade', label: 'Khối' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`min-h-[36px] rounded-lg px-4 py-1.5 text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                tab === item.id
                  ? 'bg-[#0B9850] text-white shadow-xs'
                  : 'text-[#395547] hover:text-[#0B8A49]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium */}
      <section aria-label="3 vị trí dẫn đầu" className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {topThree.map((row, idx) => (
          <div
            key={row.id}
            className={`rounded-3xl border p-5 shadow-xs ${podiumStyles[idx]} ${
              row.isCurrent ? 'ring-2 ring-[#0B9850]/30' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#3D5B4B]">Hạng #{idx + 1}</span>
              <Medal
                className={`h-6 w-6 ${
                  idx === 0 ? 'text-[#D97706]' : idx === 1 ? 'text-[#0B9850]' : 'text-[#EA580C]'
                }`}
              />
            </div>
            <h3 className="mt-3 text-lg font-bold text-[#112A1F]">{row.name}</h3>
            <p className="mt-0.5 text-xs text-[#546B5F]">{row.meta}</p>
            <p className="mt-4 tabular-nums text-2xl font-bold text-[#0A8A4B]">
              {row.score.toLocaleString('vi-VN')} {row.unit}
            </p>
          </div>
        ))}
      </section>

      {/* Scoreboard Table */}
      <section className="overflow-hidden rounded-3xl border border-[#DCECE1] bg-white shadow-xs">
        <div className="border-b border-[#EAF2EC] px-5 py-4">
          <h3 className="text-base font-bold text-[#112A1F]">Bảng điểm chi tiết</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#EAF2EC] bg-[#F4FBF6] text-xs font-bold text-[#4F6B5D]">
                <th className="px-5 py-3">Thứ hạng</th>
                <th className="px-5 py-3">
                  {tab === 'personal' ? 'Bí danh' : tab === 'class' ? 'Lớp' : 'Khối'}
                </th>
                <th className="px-5 py-3">Thông tin</th>
                <th className="px-5 py-3 text-right">Điểm số</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF5F0]">
              {activeRows.map((row, index) => (
                <tr
                  key={row.id}
                  className={
                    row.isCurrent
                      ? 'bg-[#E8FAEE] font-semibold text-[#0B4628]'
                      : 'hover:bg-[#F7FCF8]'
                  }
                >
                  <td className="px-5 py-3.5 tabular-nums font-bold">#{index + 1}</td>
                  <td className="px-5 py-3.5">
                    {row.name}
                    {row.isCurrent && (
                      <span className="ml-2 text-xs font-bold text-[#0A8A4B]">
                        · Đang theo dõi
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[#546B5F]">{row.meta}</td>
                  <td className="px-5 py-3.5 text-right tabular-nums font-bold text-[#0A8A4B]">
                    {row.score.toLocaleString('vi-VN')} {row.unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
