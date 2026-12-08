import React, { useState } from 'react';
import { BookOpen, Coffee, Flower2, Gift, PenTool, ShoppingBag } from 'lucide-react';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { SCHOOL_CONFIG } from '../config/school';
import { useEco } from '../context/EcoContext';
import { RewardItem } from '../types/eco';

function RewardIconBadge({ id }: { id: string }) {
  if (id === 'binh-nuoc') {
    return (
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6FAEE] text-[#0B8A49]">
        <Coffee className="h-6 w-6" />
      </span>
    );
  }
  if (id === 'so-tai-che') {
    return (
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1DB] text-[#D97706]">
        <BookOpen className="h-6 w-6" />
      </span>
    );
  }
  if (id === 'bo-but') {
    return (
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7]">
        <PenTool className="h-6 w-6" />
      </span>
    );
  }
  if (id === 'sen-da-mini') {
    return (
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#15803D]">
        <Flower2 className="h-6 w-6" />
      </span>
    );
  }
  return (
    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFE4EB] text-[#E11D48]">
      <ShoppingBag className="h-6 w-6" />
    </span>
  );
}

export function RewardsScreen() {
  const { state, redeemReward } = useEco();
  const [pendingReward, setPendingReward] = useState<RewardItem | null>(null);

  const handleConfirmRedeem = () => {
    if (!pendingReward) return;
    redeemReward(pendingReward.id);
    setPendingReward(null);
  };

  return (
    <div className="space-y-6">
      {/* Header Summary in Emerald Gradient */}
      <section className="eco-hero-gradient relative overflow-hidden flex flex-col justify-between gap-4 rounded-3xl p-6 text-white shadow-[0_10px_28px_rgba(14,122,66,0.22)] sm:flex-row sm:items-center">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10"
          aria-hidden="true"
        />
        <div className="relative">
          <p className="text-xs font-semibold text-[#D1FAE5]">
            Quà mẫu · {SCHOOL_CONFIG.rewardPickupLocation}
          </p>
          <h2 className="mt-1 text-xl font-bold text-white">Đổi thưởng điểm ECO</h2>
          <p className="mt-1 text-xs text-[#DCFCE7]">
            Đổi quà chỉ trừ vào số dư khả dụng, không làm giảm điểm tích lũy và thứ hạng cá nhân.
          </p>
        </div>
        <div className="relative rounded-2xl border border-white/20 bg-white/15 px-5 py-3 text-left backdrop-blur-xs sm:text-right">
          <p className="text-xs font-medium text-[#D1FAE5]">Số dư ECO khả dụng</p>
          <p className="mt-0.5 tabular-nums text-2xl font-bold text-[#FDE047]">
            {state.ecoBalance.toLocaleString('vi-VN')} ECO
          </p>
        </div>
      </section>

      {/* Gift Grid */}
      <section>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#112A1F]">Danh sách quà tặng</h3>
          <span className="text-xs font-semibold text-[#546B5F]">Quà mẫu</span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {state.rewards.map((reward) => {
            const outOfStock = reward.stock <= 0;
            const notEnough = state.ecoBalance < reward.cost;
            const disabled = outOfStock || notEnough;

            return (
              <article
                key={reward.id}
                className="flex flex-col justify-between rounded-3xl border border-[#DCECE1] bg-white p-5 shadow-xs transition-all hover:border-[#86EFAC]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <RewardIconBadge id={reward.id} />
                    <span className="text-xs font-semibold text-[#546B5F]">
                      Quà mẫu · Còn {reward.stock}
                    </span>
                  </div>

                  <h4 className="mt-4 text-base font-bold text-[#112A1F]">{reward.name}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#546B5F]">
                    {reward.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EDF4EF] pt-4">
                  <p className="tabular-nums text-lg font-bold text-[#D97706]">
                    {reward.cost.toLocaleString('vi-VN')} ECO
                  </p>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => setPendingReward(reward)}
                    className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                      disabled
                        ? 'cursor-not-allowed bg-[#E8F4EC] text-[#5E786A]'
                        : 'bg-gradient-to-r from-[#0B9850] to-[#12AC5E] text-white shadow-xs hover:brightness-95'
                    }`}
                  >
                    {outOfStock ? 'Đã hết quà' : notEnough ? 'Chưa đủ ECO' : 'Đổi quà'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Redemption History */}
      <section className="rounded-3xl border border-[#DCECE1] bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFE4EB] text-[#E11D48]">
            <Gift className="h-4 w-4" />
          </span>
          <h3 className="text-base font-bold text-[#112A1F]">Lịch sử đổi quà</h3>
        </div>

        {state.redemptions.length === 0 ? (
          <p className="mt-3 text-sm text-[#546B5F]">
            Bạn chưa đổi phần quà nào. Chọn một món quà phía trên để thực hành đổi điểm ECO.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-[#EEF5F0]">
            {state.redemptions.map((rec) => (
              <div
                key={rec.id}
                className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-bold text-[#112A1F]">{rec.rewardName}</p>
                  <p className="text-xs text-[#546B5F]">
                    {rec.timestamp} · Nhận tại {SCHOOL_CONFIG.rewardPickupLocation}
                  </p>
                </div>
                <span className="tabular-nums text-sm font-bold text-[#E11D48] whitespace-nowrap">
                  -{rec.cost.toLocaleString('vi-VN')} ECO
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <ConfirmDialog
        open={Boolean(pendingReward)}
        title="Xác nhận đổi quà"
        description={
          pendingReward
            ? `Bạn có chắc muốn đổi "${pendingReward.name}" với giá ${pendingReward.cost} ECO không? Số dư khả dụng sẽ giảm từ ${state.ecoBalance} ECO xuống ${state.ecoBalance - pendingReward.cost} ECO.`
            : ''
        }
        confirmLabel="Xác nhận đổi quà"
        onConfirm={handleConfirmRedeem}
        onCancel={() => setPendingReward(null)}
      />
    </div>
  );
}
