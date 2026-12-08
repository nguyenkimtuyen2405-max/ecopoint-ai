import React from 'react';
import { Award, Flame, Recycle, ShieldCheck } from 'lucide-react';
import { TreeStageIllustration } from '../components/EcoIllustrations';
import { SCHOOL_CONFIG } from '../config/school';
import { getLevelInfo, getTreeStageIndex, useEco } from '../context/EcoContext';

const TREE_STAGES = [
  { stage: 0, range: '0% – 19%', title: 'Hạt giống nảy mầm', desc: 'Những hành động phân loại đầu tiên của lớp.' },
  { stage: 1, range: '20% – 39%', title: 'Mầm non vươn lá', desc: 'Thói quen bỏ rác đúng thùng đang hình thành.' },
  { stage: 2, range: '40% – 59%', title: 'Cây con cứng cáp', desc: 'Lớp tích cực thu gom và tái chế hằng ngày.' },
  { stage: 3, range: '60% – 79%', title: 'Cây xanh tán rộng', desc: 'Lan tỏa lối sống xanh trong khối học.' },
  { stage: 4, range: '80% – 100%', title: 'Cây cổ thụ rợp bóng', desc: 'Tập thể xuất sắc dẫn đầu phong trào trường xanh.' },
];

export function AchievementsScreen() {
  const { state } = useEco();
  const level = getLevelInfo(state.totalEarnedEco);
  const currentTreeStage = getTreeStageIndex(state.classTreeProgress);
  const accuracy = Math.round((state.correctScans / Math.max(1, state.totalScans)) * 100);

  const badges = [
    {
      id: 'recycle-warrior',
      title: 'Chiến binh tái chế',
      criteria: 'Hoàn thành từ 20 lượt phân loại rác đúng trở lên',
      unlocked: state.correctScans >= 20,
      statusText: `${state.correctScans}/20 lượt đúng · Đã đạt`,
      icon: Recycle,
      iconBg: 'bg-[#E6FAEE] text-[#0B8A49]',
    },
    {
      id: 'green-7-days',
      title: '7 ngày xanh',
      criteria: 'Duy trì chuỗi phân loại rác liên tục 7 ngày',
      unlocked: state.greenStreakDays >= 7,
      statusText: `${state.greenStreakDays}/7 ngày · Đã đạt`,
      icon: Flame,
      iconBg: 'bg-[#FFF1DB] text-[#D97706]',
    },
    {
      id: 'super-sorter',
      title: 'Siêu phân loại',
      criteria: 'Giữ tỷ lệ phân loại đúng từ 90% trở lên với 30+ lượt',
      unlocked: state.totalScans >= 30 && accuracy >= 90,
      statusText: `${accuracy}% chính xác · Đã đạt`,
      icon: ShieldCheck,
      iconBg: 'bg-[#FFE4EB] text-[#E11D48]',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Level & Cumulative Score Card in Deep Emerald Gradient */}
      <section className="eco-hero-gradient relative overflow-hidden rounded-3xl p-6 text-white shadow-[0_10px_28px_rgba(14,122,66,0.22)]">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10"
          aria-hidden="true"
        />
        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-medium text-[#D1FAE5]">
              Cấp độ xanh · {SCHOOL_CONFIG.studentDisplayName} · {SCHOOL_CONFIG.schoolName}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white">{level.name}</h2>
            <p className="mt-1.5 text-sm text-[#DCFCE7]">
              Điểm tích lũy:{' '}
              <span className="tabular-nums font-bold text-[#FDE047]">
                {state.totalEarnedEco.toLocaleString('vi-VN')} ECO
              </span>{' '}
              <span aria-hidden="true">·</span> Mốc tiếp theo:{' '}
              <span className="tabular-nums font-bold text-white">
                {level.nextMilestone.toLocaleString('vi-VN')} ECO
              </span>
            </p>
          </div>

          <div className="w-full rounded-2xl border border-white/15 bg-white/12 p-4 backdrop-blur-xs md:w-80">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#DCFCE7]">
                Tiến độ cấp ({level.minEco} – {level.nextMilestone} ECO)
              </span>
              <span className="tabular-nums text-[#FDE047]">{level.progressPercent}%</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-black/20">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FDE047] to-[#F59E0B] transition-all duration-300"
                style={{ width: `${level.progressPercent}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-[#D1FAE5]">
              Còn{' '}
              <span className="tabular-nums font-bold text-white">
                {Math.max(0, level.nextMilestone - state.totalEarnedEco)} ECO
              </span>{' '}
              nữa để lên cấp tiếp theo
            </p>
          </div>
        </div>
      </section>

      {/* 3 Badges */}
      <section>
        <h3 className="text-lg font-bold text-[#112A1F]">Huy hiệu đã mở khóa</h3>
        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.id}
                className="rounded-2xl border border-[#DCECE1] bg-white p-5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${badge.iconBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <Award
                    className={`h-5 w-5 ${
                      badge.unlocked ? 'text-[#F59E0B]' : 'text-[#CBD5CE]'
                    }`}
                  />
                </div>
                <h4 className="mt-4 text-base font-bold text-[#112A1F]">{badge.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-[#546B5F]">{badge.criteria}</p>
                <p className="mt-3 tabular-nums text-xs font-bold text-[#0A8A4B]">
                  {badge.statusText}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5 Stages of Class Tree */}
      <section className="rounded-3xl border border-[#DCECE1] bg-white p-6 shadow-xs">
        <div>
          <h3 className="text-lg font-bold text-[#112A1F]">
            5 giai đoạn phát triển cây lớp {SCHOOL_CONFIG.className}
          </h3>
          <p className="mt-0.5 text-xs text-[#546B5F]">
            Hiện tại lớp {SCHOOL_CONFIG.className} đang ở mức {state.classTreeProgress}% — Giai đoạn {currentTreeStage + 1}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TREE_STAGES.map((item) => {
            const isCurrent = item.stage === currentTreeStage;
            const isPassed = item.stage < currentTreeStage;
            return (
              <div
                key={item.stage}
                className={`flex flex-col items-center rounded-2xl border p-4 text-center transition-all ${
                  isCurrent
                    ? 'border-[#0B9850] bg-[#ECFBF1] ring-2 ring-[#0B9850]/20'
                    : isPassed
                      ? 'border-[#DCECE1] bg-[#FAFDF9]'
                      : 'border-[#E6EFE8] bg-white opacity-85'
                }`}
              >
                <TreeStageIllustration stage={item.stage} className="h-24 w-24" />
                <p className="mt-2 text-xs font-bold text-[#0A8A4B]">
                  Giai đoạn {item.stage + 1} · {item.range}
                </p>
                <h4 className="mt-1 text-sm font-bold text-[#112A1F]">{item.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-[#546B5F]">{item.desc}</p>
                <p className="mt-2 text-xs font-bold text-[#0B8A49]">
                  {isCurrent
                    ? `Đang ở đây (${state.classTreeProgress}%)`
                    : isPassed
                      ? 'Đã vượt qua'
                      : 'Sắp đạt tới'}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
