import React from 'react';
import { CheckCircle2, Clock, Gift, Target } from 'lucide-react';
import { useEco } from '../context/EcoContext';

export function MissionsScreen() {
  const { missions, claimMission } = useEco();

  const completedCount = missions.filter((m) => m.status === 'claimed').length;

  return (
    <div className="space-y-6">
      <div className="eco-mission-gradient flex flex-col justify-between gap-3 rounded-3xl border border-[#FDE08A] p-5 shadow-xs sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFE4EB] text-[#E11D48]">
            <Target className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-[#112A1F]">Nhiệm vụ sống xanh</h2>
            <p className="mt-0.5 text-xs text-[#546B5F]">
              Hoàn thành từng mục tiêu để nhận thưởng điểm ECO và đóng góp cho lớp
            </p>
          </div>
        </div>
        <p className="tabular-nums text-sm font-bold text-[#0A8A4B]">
          Đã nhận thưởng: {completedCount}/{missions.length} nhiệm vụ
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {missions.map((mission) => {
          const percent = Math.min(100, Math.round((mission.current / mission.target) * 100));
          const isClaimed = mission.status === 'claimed';
          const isClaimable = mission.status === 'claimable';

          return (
            <article
              key={mission.id}
              className={`flex flex-col justify-between rounded-3xl border p-6 shadow-xs transition-all ${
                isClaimable
                  ? 'border-[#86EFAC] bg-gradient-to-br from-white to-[#ECFDF3]'
                  : isClaimed
                    ? 'border-[#DCECE1] bg-[#FAFDFB]'
                    : 'border-[#DCECE1] bg-white'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-[#112A1F]">{mission.title}</h3>
                  <span className="tabular-nums text-sm font-bold text-[#D97706] whitespace-nowrap shrink-0">
                    +{mission.rewardEco} ECO
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#546B5F]">
                  {mission.description}
                </p>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#4F6B5D]">Tiến độ</span>
                    <span className="tabular-nums text-[#112A1F]">
                      {mission.current}/{mission.target} {mission.unit}
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#EAF3EC]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isClaimed
                          ? 'bg-[#6EE7B7]'
                          : isClaimable
                            ? 'bg-gradient-to-r from-[#0B9850] to-[#22C55E]'
                            : 'bg-gradient-to-r from-[#0E9F57] to-[#84CC16]'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#EDF4EF] pt-4">
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  {isClaimed ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#0A8A4B]" />
                      <span className="text-[#0A8A4B]">Đã nhận thưởng</span>
                    </>
                  ) : isClaimable ? (
                    <>
                      <Gift className="h-4 w-4 text-[#D97706]" />
                      <span className="text-[#D97706]">Đủ điều kiện nhận thưởng</span>
                    </>
                  ) : (
                    <>
                      <Clock className="h-4 w-4 text-[#546B5F]" />
                      <span className="text-[#546B5F]">Đang thực hiện</span>
                    </>
                  )}
                </div>

                {isClaimable ? (
                  <button
                    type="button"
                    onClick={() => claimMission(mission.id, mission.rewardEco, mission.title)}
                    className="min-h-[38px] rounded-xl bg-gradient-to-r from-[#0B9850] to-[#12AC5E] px-4 py-1.5 text-xs font-bold text-white shadow-xs transition-all hover:brightness-95 whitespace-nowrap shrink-0"
                  >
                    Nhận thưởng
                  </button>
                ) : isClaimed ? (
                  <button
                    type="button"
                    disabled
                    className="min-h-[38px] cursor-not-allowed rounded-xl bg-[#E8F4EC] px-4 py-1.5 text-xs font-semibold text-[#4E6B5C] whitespace-nowrap shrink-0"
                  >
                    Đã nhận thưởng
                  </button>
                ) : (
                  <span className="text-xs font-semibold text-[#546B5F]">Đang thực hiện</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
