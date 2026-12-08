import React, { useState } from 'react';
import {
  Award,
  BarChart3,
  Gift,
  Home,
  Menu,
  ScanLine,
  Star,
  Target,
  Trophy,
  UserCheck,
  X,
} from 'lucide-react';
import { SCHOOL_CONFIG } from '../config/school';
import { getLevelInfo, useEco } from '../context/EcoContext';
import { ScreenId } from '../types/eco';
import { SproutLogoMark } from './EcoIllustrations';

interface NavItem {
  id: ScreenId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Trang chủ', icon: Home },
  { id: 'scanner', label: 'AI Quét rác', icon: ScanLine },
  { id: 'achievements', label: 'Thành tích xanh', icon: Award },
  { id: 'leaderboard', label: 'Bảng xếp hạng', icon: Trophy },
  { id: 'statistics', label: 'Thống kê', icon: BarChart3 },
  { id: 'missions', label: 'Nhiệm vụ', icon: Target },
  { id: 'rewards', label: 'Đổi thưởng', icon: Gift },
  { id: 'profile', label: 'Cá nhân & IoT', icon: UserCheck },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { state, activeScreen, setActiveScreen } = useEco();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentNav = NAV_ITEMS.find((item) => item.id === activeScreen) ?? NAV_ITEMS[0];
  const levelInfo = getLevelInfo(state.totalEarnedEco);

  const handleSelectScreen = (id: ScreenId) => {
    setActiveScreen(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-[#112A1F] lg:flex">
      {/* Desktop Crisp White Sidebar with Emerald Accents */}
      <aside className="hidden lg:flex lg:w-[264px] lg:shrink-0 lg:flex-col lg:border-r lg:border-[#DFECE3] lg:bg-white lg:sticky lg:top-0 lg:h-screen">
        <div className="flex items-center gap-3 border-b border-[#EAF2EC] px-5 py-5">
          <SproutLogoMark className="h-10 w-10 shrink-0" />
          <div className="min-w-0">
            <p className="truncate text-base font-bold tracking-tight text-[#112A1F]">
              {SCHOOL_CONFIG.appName}
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScreen(item.id)}
                className={`flex w-full min-h-[42px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0B9850] to-[#12AC5E] text-white font-semibold shadow-[0_4px_12px_rgba(12,154,82,0.24)]'
                    : 'text-[#395045] hover:bg-[#EEF9F1] hover:text-[#0B7740]'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-[#4E6B5C]'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Student Profile Card inside Sidebar (Student name & School name on two separate lines) */}
        <div className="border-t border-[#EAF2EC] p-4">
          <div className="rounded-2xl border border-[#C7ECD4] bg-[#EFFBF3] p-3.5">
            <p className="text-sm font-bold text-[#112A1F]">{SCHOOL_CONFIG.studentDisplayName}</p>
            <p className="mt-0.5 text-xs font-medium leading-snug text-[#276345]">
              {SCHOOL_CONFIG.schoolName}
            </p>
            <div className="mt-3">
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="text-[#3C5B4B]">{levelInfo.name}</span>
                <span className="tabular-nums text-[#0B8748]">{levelInfo.progressPercent}%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#D5EFE0]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0B9850] to-[#22C55E] transition-all duration-300"
                  style={{ width: `${levelInfo.progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-white text-[#112A1F] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EAF2EC] px-4 py-4">
              <div className="flex items-center gap-2.5">
                <SproutLogoMark className="h-9 w-9 shrink-0" />
                <span className="text-base font-bold text-[#112A1F]">{SCHOOL_CONFIG.appName}</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Đóng menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[#4E6B5C] hover:bg-[#EEF9F1]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Menu di động">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeScreen === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectScreen(item.id)}
                    className={`flex w-full min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-gradient-to-r from-[#0B9850] to-[#12AC5E] text-white font-semibold'
                        : 'text-[#395045] hover:bg-[#EEF9F1] hover:text-[#0B7740]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="border-t border-[#EAF2EC] p-4">
              <div className="rounded-2xl border border-[#C7ECD4] bg-[#EFFBF3] p-3.5">
                <p className="text-sm font-bold text-[#112A1F]">{SCHOOL_CONFIG.studentDisplayName}</p>
                <p className="mt-0.5 text-xs font-medium text-[#276345]">{SCHOOL_CONFIG.schoolName}</p>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar (Desktop + Mobile) */}
        <header className="sticky top-0 z-30 flex h-14 sm:h-16 items-center justify-between gap-4 border-b border-[#DFECE3] bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu điều hướng"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4E6DA] bg-white text-[#112A1F] hover:bg-[#EFF9F2] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="truncate text-base font-bold text-[#112A1F] sm:text-lg">
              {currentNav.label}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <div className="flex items-center gap-1.5 text-right">
              <Star className="h-4 w-4 fill-[#FBBF24] text-[#F59E0B] shrink-0" />
              <span className="tabular-nums text-sm font-bold text-[#0A8A4B] sm:text-base">
                {state.ecoBalance.toLocaleString('vi-VN')} ECO
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleSelectScreen('scanner')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#0B9850] to-[#12AC5E] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_4px_12px_rgba(12,154,82,0.26)] transition-all hover:brightness-95 sm:px-4 sm:text-sm whitespace-nowrap shrink-0"
            >
              <ScanLine className="h-4 w-4 shrink-0" />
              <span>Quét rác ngay</span>
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
          {children}
        </main>
      </div>
    </div>
  );
}
