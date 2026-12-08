import React, { useState } from 'react';
import { MapPin, RotateCcw, School, User } from 'lucide-react';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { WasteBinIllustration } from '../components/EcoIllustrations';
import { SCHOOL_CONFIG } from '../config/school';
import { IOT_STATIONS, useEco } from '../context/EcoContext';

export function ProfileScreen() {
  const { state, resetDemoData } = useEco();
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const handleConfirmReset = () => {
    resetDemoData();
    setConfirmResetOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Student Profile + Reset Action */}
      <section className="flex flex-col justify-between gap-5 rounded-3xl border border-[#CBEFD8] bg-gradient-to-br from-white to-[#EFFBF3] p-6 shadow-xs sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B9850] to-[#12AC5E] text-white shadow-sm">
            <User className="h-7 w-7" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#0A8A4B]">
              Bí danh xếp hạng: {SCHOOL_CONFIG.studentAlias}
            </p>
            <h2 className="mt-0.5 text-xl font-bold text-[#112A1F]">
              {SCHOOL_CONFIG.studentDisplayName}
            </h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-[#4F6B5D]">
              <School className="h-4 w-4 shrink-0 text-[#0B8A49]" />
              <span>
                Lớp {SCHOOL_CONFIG.className} · {SCHOOL_CONFIG.schoolName}
              </span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-2 text-xs font-bold text-[#DC2626] transition-colors hover:bg-[#FEE2E2] whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span>Đặt lại dữ liệu mẫu</span>
        </button>
      </section>

      {/* 4 Simulated IoT Stations */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-[#112A1F]">Trạm thu gom thông minh IoT</h3>
            <p className="text-xs text-[#546B5F]">
              Theo dõi mức đầy tại các điểm đặt thùng rác trong khuôn viên trường
            </p>
          </div>
          <span className="text-xs font-bold text-[#0A8A4B]">Dữ liệu IoT mô phỏng</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {IOT_STATIONS.map((station) => {
            const barColor =
              station.fillPercent >= 80
                ? 'bg-[#EF4444]'
                : station.fillPercent >= 60
                  ? 'bg-[#F59E0B]'
                  : 'bg-gradient-to-r from-[#0B9850] to-[#22C55E]';

            return (
              <article
                key={station.id}
                className="rounded-3xl border border-[#DCECE1] bg-white p-5 shadow-xs"
              >
                <div className="flex items-start gap-4">
                  <WasteBinIllustration binId={station.binId} className="h-14 w-12 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-base font-bold text-[#112A1F]">{station.name}</h4>
                      <span className="tabular-nums text-base font-bold text-[#0A8A4B] whitespace-nowrap">
                        {station.fillPercent}%
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#546B5F]">
                      Nhóm rác: {station.groupName}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#4F6B5D]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0B8A49]" />
                      <span>{station.location}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-[#546B5F]">
                    <span>Mức đầy cảm biến (Dữ liệu IoT mô phỏng)</span>
                    <span className="tabular-nums font-bold text-[#112A1F]">
                      {station.fillPercent}/100%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EAF3EC]">
                    <div
                      className={`h-full rounded-full ${barColor}`}
                      style={{ width: `${station.fillPercent}%` }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Sorting Activity Log */}
      <section className="overflow-hidden rounded-3xl border border-[#DCECE1] bg-white shadow-xs">
        <div className="flex items-center justify-between gap-2 border-b border-[#EAF2EC] px-6 py-4">
          <h3 className="text-lg font-bold text-[#112A1F]">Nhật ký phân loại gần đây</h3>
          <span className="tabular-nums text-xs font-bold text-[#0A8A4B]">
            {state.activities.length} bản ghi gần đây
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#EAF2EC] bg-[#F4FBF6] text-xs font-bold text-[#4F6B5D]">
                <th className="px-5 py-3">Vật phẩm</th>
                <th className="px-5 py-3">Nhóm rác</th>
                <th className="px-5 py-3">Thùng đã bỏ</th>
                <th className="px-5 py-3">Thời gian</th>
                <th className="px-5 py-3 text-right">Điểm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF5F0]">
              {state.activities.map((act) => (
                <tr key={act.id} className="hover:bg-[#F7FCF8]">
                  <td className="px-5 py-3.5 font-bold text-[#112A1F]">{act.itemName}</td>
                  <td className="px-5 py-3.5 text-xs text-[#4F6B5D]">{act.groupName}</td>
                  <td className="px-5 py-3.5 text-xs text-[#4F6B5D]">{act.binName}</td>
                  <td className="px-5 py-3.5 text-xs text-[#5E776A] whitespace-nowrap">
                    {act.timestamp}
                  </td>
                  <td className="px-5 py-3.5 text-right tabular-nums font-bold text-[#0A8A4B] whitespace-nowrap">
                    +{act.ecoEarned} ECO
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ConfirmDialog
        open={confirmResetOpen}
        title="Đặt lại dữ liệu mẫu?"
        description="Thao tác này sẽ khôi phục số dư về 250 ECO, 32 lượt phân loại, cây lớp 6A ở mức 68%, danh sách quà mẫu và toàn bộ nhật ký ban đầu."
        confirmLabel="Đặt lại dữ liệu"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
}
