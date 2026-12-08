import React from 'react';
import { Flame, Gift, Recycle, ScanLine, Star, Target, Trophy, Wifi } from 'lucide-react';
import { SproutLogoMark, TreeStageIllustration } from '../components/EcoIllustrations';
import { SCHOOL_CONFIG } from '../config/school';
import { getLevelInfo, getTreeStageIndex, useEco } from '../context/EcoContext';

export function HomeScreen() {
  const { state, setActiveScreen, missions } = useEco();
  const treeStage = getTreeStageIndex(state.classTreeProgress);
  const levelInfo = getLevelInfo(state.totalEarnedEco);
  const sortThreeMission = missions.find((m) => m.id === 'sort-3-groups') ?? missions[0];
  const recentThree = state.activities.slice(0, 3);

  const stageNames = [
    'Hạt giống nảy mầm',
    'Mầm non vươn lá',
    'Cây con cứng cáp',
    'Cây xanh tán rộng',
    'Cây cổ thụ rợp bóng',
  ];

  return (
    <div className="space-y-6">
      {/* Greeting Row */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#CBEED8] bg-[#E8FAEE] shadow-sm">
            <SproutLogoMark className="h-8 w-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#112A1F] sm:text-2xl [text-wrap:balance]">
              {SCHOOL_CONFIG.homeGreeting}
            </h2>
            <p className="mt-0.5 text-sm font-medium text-[#4F6B5D]">
              {SCHOOL_CONFIG.homeSubtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveScreen('profile')}
          className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-xl border border-[#CBEED8] bg-white px-4 py-2 text-xs font-semibold text-[#0B7C43] shadow-sm transition-colors hover:bg-[#EFFBF3] sm:self-auto whitespace-nowrap shrink-0"
        >
          <Wifi className="h-4 w-4 text-[#10A357]" />
          <span>4 trạm IoT sẵn sàng</span>
        </button>
      </section>

      {/* Main 2-Column Dashboard Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Hero Emerald ECO Card + Warm Mission Card + Primary CTA + Shortcuts */}
        <div className="space-y-5 lg:col-span-7">
          {/* Hero Deep Emerald Card */}
          <section
            aria-label="Điểm xanh và tổng quan"
            className="eco-hero-gradient relative overflow-hidden rounded-3xl p-6 text-white shadow-[0_12px_30px_rgba(14,122,66,0.24)]"
          >
            {/* Soft geometric backdrop rings */}
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-16 right-16 h-40 w-40 rounded-full bg-white/5"
              aria-hidden="true"
            />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white shadow-md">
                <TreeStageIllustration stage={1} className="h-20 w-20" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[#D1FAE5]">Số dư ECO hiện có</p>
                <div className="mt-1 flex items-center gap-2.5">
                  <Star className="h-7 w-7 fill-[#FACC15] text-[#FACC15] shrink-0" />
                  <p className="tabular-nums text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {state.ecoBalance.toLocaleString('vi-VN')} ECO
                  </p>
                </div>

                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#DCFCE7]">
                      Cấp độ: <strong className="font-semibold text-white">{levelInfo.name}</strong>
                    </span>
                    <span className="tabular-nums font-semibold text-[#FEF08A]">
                      {state.totalEarnedEco}/{levelInfo.nextMilestone}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-black/20">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#FDE047] to-[#F59E0B] transition-all duration-300"
                      style={{ width: `${levelInfo.progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2 Sub-metrics inside Hero Card (32 lượt phân loại & Chuỗi xanh 7 ngày) */}
            <div className="relative mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/12 px-4 py-3 backdrop-blur-xs">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0B8A49]">
                  <Recycle className="h-5 w-5" />
                </span>
                <div>
                  <p className="tabular-nums text-lg font-bold text-white">
                    {state.totalScans.toLocaleString('vi-VN')} lượt phân loại
                  </p>
                  <p className="text-xs text-[#D1FAE5]">
                    Chính xác {Math.round((state.correctScans / Math.max(1, state.totalScans)) * 100)}%
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/12 px-4 py-3 backdrop-blur-xs">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
                  <Flame className="h-5 w-5" />
                </span>
                <div>
                  <p className="tabular-nums text-lg font-bold text-white">
                    Chuỗi xanh {state.greenStreakDays} ngày
                  </p>
                  <p className="text-xs text-[#D1FAE5]">Duy trì cùng lớp {SCHOOL_CONFIG.className}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Warm Sunlit Yellow Mission Card */}
          <section className="eco-mission-gradient rounded-2xl border border-[#FDE08A] p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFE4EB] text-[#E11D48]">
                  <Target className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-[#112A1F]">Nhiệm vụ hôm nay</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveScreen('missions')}
                className="rounded-lg border border-[#F5D67B] bg-white px-3 py-1.5 text-xs font-semibold text-[#112A1F] transition-colors hover:bg-[#FFFBEB] whitespace-nowrap shrink-0"
              >
                Tất cả
              </button>
            </div>

            <div className="mt-3.5">
              <p className="text-sm font-bold text-[#112A1F]">{sortThreeMission.title}</p>
              <div className="mt-1.5 flex items-center justify-between text-xs font-semibold">
                <span className="text-[#546B5F]">
                  Tiến độ:{' '}
                  <strong className="tabular-nums text-[#112A1F]">
                    {sortThreeMission.current}/{sortThreeMission.target}
                  </strong>
                </span>
                <span className="tabular-nums text-[#0B8A49]">
                  +{sortThreeMission.rewardEco} ECO khi hoàn thành
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#FDEAB4]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0E9F57] to-[#84CC16] transition-all duration-300"
                  style={{
                    width: `${Math.min(100, Math.round((sortThreeMission.current / sortThreeMission.target) * 100))}%`,
                  }}
                />
              </div>
            </div>
          </section>

          {/* Dominant Emerald Action Button */}
          <button
            type="button"
            onClick={() => setActiveScreen('scanner')}
            className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#0A954E] to-[#12AC5E] px-6 py-3.5 text-base font-bold text-white shadow-[0_6px_18px_rgba(12,154,82,0.28)] transition-all hover:brightness-95"
          >
            <ScanLine className="h-5 w-5 shrink-0" />
            <span>Quét rác ngay</span>
          </button>

          {/* 3 Shortcuts: Nhiệm vụ, Bảng xếp hạng, Đổi thưởng */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => setActiveScreen('missions')}
              className="flex items-center gap-3 rounded-2xl border border-[#DCECE1] bg-white p-4 text-left shadow-xs transition-all hover:border-[#22C55E] hover:shadow-sm"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1DB] text-[#D97706]">
                <Target className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold text-[#112A1F] whitespace-nowrap">Nhiệm vụ</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveScreen('leaderboard')}
              className="flex items-center gap-3 rounded-2xl border border-[#DCECE1] bg-white p-4 text-left shadow-xs transition-all hover:border-[#22C55E] hover:shadow-sm"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#CA8A04]">
                <Trophy className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold text-[#112A1F] whitespace-nowrap">Bảng xếp hạng</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveScreen('rewards')}
              className="flex items-center gap-3 rounded-2xl border border-[#DCECE1] bg-white p-4 text-left shadow-xs transition-all hover:border-[#22C55E] hover:shadow-sm"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFE4EB] text-[#E11D48]">
                <Gift className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold text-[#112A1F] whitespace-nowrap">Đổi thưởng</span>
            </button>
          </div>
        </div>

        {/* Right Column: Class 6A Virtual Tree + 3 Recent Activities */}
        <div className="space-y-5 lg:col-span-5">
          {/* Class 6A Virtual Tree Card */}
          <section className="rounded-3xl border border-[#DCECE1] bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-[#112A1F]">
                Cây xanh lớp {SCHOOL_CONFIG.className}
              </h3>
              <button
                type="button"
                onClick={() => setActiveScreen('achievements')}
                className="text-xs font-semibold text-[#0B8A49] hover:underline whitespace-nowrap shrink-0"
              >
                Xem chi tiết
              </button>
            </div>

            <div className="mt-4 flex flex-col items-center gap-4 rounded-2xl border border-[#D4F2DF] bg-[#EFFBF3] p-4 sm:flex-row">
              <TreeStageIllustration
                stage={treeStage}
                progress={state.classTreeProgress}
                className="h-32 w-32 shrink-0"
              />
              <div className="w-full flex-1">
                <p className="text-xs font-medium text-[#4F6B5D]">
                  Giai đoạn {treeStage + 1}/5 · {stageNames[treeStage]}
                </p>
                <p className="mt-1 tabular-nums text-3xl font-bold text-[#0A8A4B]">
                  {state.classTreeProgress}%
                </p>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#D1FAE5]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0B9850] to-[#22C55E] transition-all duration-300"
                    style={{ width: `${state.classTreeProgress}%` }}
                  />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#4F6B5D]">
                  Cùng lớp {SCHOOL_CONFIG.className} tích thêm điểm để cây lớn hơn!
                </p>
              </div>
            </div>
          </section>

          {/* 3 Recent Activities Card */}
          <section className="rounded-3xl border border-[#DCECE1] bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-bold text-[#112A1F]">Hoạt động gần nhất</h3>
              <button
                type="button"
                onClick={() => setActiveScreen('statistics')}
                className="text-xs font-semibold text-[#0B8A49] hover:underline whitespace-nowrap shrink-0"
              >
                Thống kê
              </button>
            </div>

            <div className="mt-4 divide-y divide-[#EEF5F0]">
              {recentThree.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8FAEE] text-[#0B8A49]">
                      <Recycle className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#112A1F]">{item.itemName}</p>
                      <p className="truncate text-xs text-[#546B5F]">
                        {item.groupName} <span aria-hidden="true">·</span> {item.timestamp}
                      </p>
                    </div>
                  </div>
                  <span className="tabular-nums text-sm font-bold text-[#0A8A4B] whitespace-nowrap shrink-0">
                    +{item.ecoEarned} ECO
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
