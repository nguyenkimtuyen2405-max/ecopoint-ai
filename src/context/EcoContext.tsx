import React, { createContext, useContext, useEffect, useState } from 'react';
import { SCHOOL_CONFIG } from '../config/school';
import {
  ActivityLogItem,
  EcoAppState,
  IoTStation,
  RewardItem,
  ScreenId,
  ToastMessage,
  WasteBin,
  WasteGroupId,
  WasteSample,
} from '../types/eco';

const STORAGE_KEY = 'ecopoint_su_pham_state_v1';

export const WASTE_BINS: WasteBin[] = [
  {
    id: 'nhua-kim-loai',
    name: 'Thùng tái chế nhựa và kim loại',
    shortName: 'Nhựa và kim loại',
    color: '#D97706',
    bgTint: '#FEF3C7',
    borderColor: '#F59E0B',
    description: 'Chai nhựa PET, lon nhôm, nắp nhựa sạch',
  },
  {
    id: 'giay-bia',
    name: 'Thùng tái chế giấy và bìa',
    shortName: 'Giấy và bìa',
    color: '#2563EB',
    bgTint: '#DBEAFE',
    borderColor: '#3B82F6',
    description: 'Tập vở cũ, giấy in, hộp giấy carton khô',
  },
  {
    id: 'huu-co',
    name: 'Thùng rác hữu cơ',
    shortName: 'Hữu cơ',
    color: '#15803D',
    bgTint: '#DCFCE7',
    borderColor: '#22C55E',
    description: 'Vỏ trái cây, lá cây, thức ăn thừa phân hủy sinh học',
  },
  {
    id: 'nguy-hai',
    name: 'Thùng pin và rác nguy hại',
    shortName: 'Pin và rác nguy hại',
    color: '#DC2626',
    bgTint: '#FEE2E2',
    borderColor: '#EF4444',
    description: 'Pin cũ, bóng đèn hỏng, linh kiện điện tử nhỏ',
  },
];

export const WASTE_SAMPLES: WasteSample[] = [
  {
    id: 'chai-pet',
    name: 'Chai nhựa PET',
    material: 'Nhựa PET trong suốt (#1)',
    groupName: 'Nhựa và kim loại',
    binId: 'nhua-kim-loai',
    binName: 'Thùng tái chế nhựa và kim loại',
    guide: 'Đổ hết nước thừa, bóp dẹp chai trước khi bỏ vào thùng tái chế nhựa và kim loại.',
    ecoReward: 10,
    isPetBottle: true,
  },
  {
    id: 'lon-nhom',
    name: 'Lon nhôm',
    material: 'Kim loại nhôm tái chế',
    groupName: 'Nhựa và kim loại',
    binId: 'nhua-kim-loai',
    binName: 'Thùng tái chế nhựa và kim loại',
    guide: 'Tráng sơ phần nước ngọt còn sót lại và bỏ vào thùng tái chế nhựa và kim loại.',
    ecoReward: 10,
  },
  {
    id: 'hop-carton',
    name: 'Hộp giấy carton',
    material: 'Bìa giấy kraft nhiều lớp',
    groupName: 'Giấy và bìa',
    binId: 'giay-bia',
    binName: 'Thùng tái chế giấy và bìa',
    guide: 'Gỡ bỏ băng keo nhựa nếu có, gấp phẳng hộp và bỏ vào thùng giấy và bìa.',
    ecoReward: 10,
  },
  {
    id: 'vo-chuoi',
    name: 'Vỏ chuối',
    material: 'Chất hữu cơ phân hủy sinh học',
    groupName: 'Hữu cơ',
    binId: 'huu-co',
    binName: 'Thùng rác hữu cơ',
    guide: 'Không bọc túi nilon; bỏ trực tiếp phần vỏ hữu cơ vào thùng rác hữu cơ.',
    ecoReward: 10,
  },
];

export const IOT_STATIONS: IoTStation[] = [
  {
    id: 'tram-nhua-kim-loai',
    name: 'Trạm Nhựa và kim loại',
    groupName: 'Nhựa và kim loại',
    binId: 'nhua-kim-loai',
    location: 'Sân trường khu A · Cạnh căn-tin học sinh',
    fillPercent: 42,
  },
  {
    id: 'tram-giay-bia',
    name: 'Trạm Giấy và bìa',
    groupName: 'Giấy và bìa',
    binId: 'giay-bia',
    location: 'Hành lang tầng 2 · Dãy phòng học khối 6',
    fillPercent: 58,
  },
  {
    id: 'tram-huu-co',
    name: 'Trạm Hữu cơ',
    groupName: 'Hữu cơ',
    binId: 'huu-co',
    location: 'Khu vực nhà ăn & Vườn thực nghiệm xanh',
    fillPercent: 64,
  },
  {
    id: 'tram-nguy-hai',
    name: 'Trạm Pin và rác nguy hại',
    groupName: 'Pin và rác nguy hại',
    binId: 'nguy-hai',
    location: 'Sảnh chính nhà B · Cạnh phòng Bảo vệ',
    fillPercent: 18,
  },
];

export const INITIAL_REWARDS: RewardItem[] = [
  {
    id: 'binh-nuoc',
    name: 'Bình nước',
    cost: 120,
    stock: 8,
    category: 'Đồ dùng học đường',
    description: 'Bình giữ nhiệt 500ml in biểu tượng mầm cây EcoPoint Học Đường.',
  },
  {
    id: 'so-tai-che',
    name: 'Sổ tái chế',
    cost: 80,
    stock: 14,
    category: 'Văn phòng phẩm',
    description: 'Sổ tay giấy kraft 120 trang làm từ giấy tái chế thân thiện môi trường.',
  },
  {
    id: 'bo-but',
    name: 'Bộ bút',
    cost: 60,
    stock: 20,
    category: 'Văn phòng phẩm',
    description: 'Bộ 3 bút bi vỏ giấy ép kèm thước kẻ gỗ tự nhiên.',
  },
  {
    id: 'sen-da-mini',
    name: 'Sen đá mini',
    cost: 150,
    stock: 6,
    category: 'Cây xanh lớp học',
    description: 'Chậu sen đá gốm sứ đặt bàn học, dễ chăm sóc và lọc không khí.',
  },
  {
    id: 'tui-vai',
    name: 'Túi vải',
    cost: 200,
    stock: 5,
    category: 'Phụ kiện xanh',
    description: 'Túi vải canvas dày dặn thay thế túi nilon khi đi học và sinh hoạt.',
  },
];

export const INITIAL_ACTIVITIES: ActivityLogItem[] = [
  {
    id: 'act-1',
    itemName: 'Chai nhựa',
    groupName: 'Nhựa và kim loại',
    binName: 'Thùng tái chế nhựa và kim loại',
    binId: 'nhua-kim-loai',
    ecoEarned: 10,
    timestamp: 'Hôm nay · 09:40',
    isCorrect: true,
  },
  {
    id: 'act-2',
    itemName: 'Tập vở cũ',
    groupName: 'Giấy và bìa',
    binName: 'Thùng tái chế giấy và bìa',
    binId: 'giay-bia',
    ecoEarned: 10,
    timestamp: 'Hôm qua · 15:20',
    isCorrect: true,
  },
  {
    id: 'act-3',
    itemName: 'Lon nước ngọt',
    groupName: 'Nhựa và kim loại',
    binName: 'Thùng tái chế nhựa và kim loại',
    binId: 'nhua-kim-loai',
    ecoEarned: 10,
    timestamp: 'Hôm qua · 10:15',
    isCorrect: true,
  },
];

export function createInitialState(): EcoAppState {
  return {
    ecoBalance: 250,
    totalEarnedEco: 250,
    totalScans: 32,
    correctScans: 30,
    greenStreakDays: 7,
    classTreeProgress: 68,
    class6AScore: 2450,
    distinctGroupsSorted: ['nhua-kim-loai', 'giay-bia'],
    petBottlesCount: 1,
    claimedMissionIds: ['streak-7-days'],
    activities: INITIAL_ACTIVITIES,
    rewards: INITIAL_REWARDS.map((r) => ({ ...r })),
    redemptions: [],
    wasteGroupCounts: {
      'nhua-kim-loai': 14,
      'giay-bia': 10,
      'huu-co': 6,
      'nguy-hai': 2,
    },
    todayAddedScans: 0,
    todayAddedEco: 0,
  };
}

function loadInitialState(): EcoAppState {
  if (typeof window === 'undefined') {
    return createInitialState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<EcoAppState>;
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      wasteGroupCounts: {
        ...base.wasteGroupCounts,
        ...(parsed.wasteGroupCounts ?? {}),
      },
    };
  } catch {
    return createInitialState();
  }
}

export function getLevelInfo(totalEarnedEco: number) {
  if (totalEarnedEco < 100) {
    return {
      name: 'Hạt mầm mới',
      minEco: 0,
      nextMilestone: 100,
      progressPercent: Math.min(100, Math.round((totalEarnedEco / 100) * 100)),
    };
  }
  if (totalEarnedEco < 300) {
    return {
      name: 'Chồi xanh tích cực',
      minEco: 100,
      nextMilestone: 300,
      progressPercent: Math.min(100, Math.round(((totalEarnedEco - 100) / 200) * 100)),
    };
  }
  if (totalEarnedEco < 600) {
    return {
      name: 'Cây non vững chãi',
      minEco: 300,
      nextMilestone: 600,
      progressPercent: Math.min(100, Math.round(((totalEarnedEco - 300) / 300) * 100)),
    };
  }
  return {
    name: 'Đại sứ rừng xanh',
    minEco: 600,
    nextMilestone: 1000,
    progressPercent: Math.min(100, Math.round(((totalEarnedEco - 600) / 400) * 100)),
  };
}

export function getTreeStageIndex(progress: number): number {
  if (progress < 20) return 0;
  if (progress < 40) return 1;
  if (progress < 60) return 2;
  if (progress < 80) return 3;
  return 4;
}

export interface MissionDefinition {
  id: string;
  title: string;
  description: string;
  rewardEco: number;
  current: number;
  target: number;
  unit: string;
  status: 'in-progress' | 'claimable' | 'claimed';
}

interface EcoContextValue {
  state: EcoAppState;
  activeScreen: ScreenId;
  setActiveScreen: (screen: ScreenId) => void;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (type: ToastMessage['type'], text: string) => void;
  recordValidSort: (sample: WasteSample) => void;
  claimMission: (missionId: string, rewardEco: number, title: string) => void;
  redeemReward: (rewardId: string) => boolean;
  resetDemoData: () => void;
  missions: MissionDefinition[];
}

const EcoContext = createContext<EcoContextValue | null>(null);

function formatNowTime(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `Vừa xong · ${hh}:${mm}`;
}

export function EcoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<EcoAppState>(() => loadInitialState());
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    document.title = `${SCHOOL_CONFIG.appName} — ${SCHOOL_CONFIG.schoolName}`;
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in sandboxed iframes
    }
  }, [state]);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const pushToast = (type: ToastMessage['type'], text: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, type, text }]);
    window.setTimeout(() => {
      dismissToast(id);
    }, 3600);
  };

  const recordValidSort = (sample: WasteSample) => {
    setState((prev) => {
      const nextDistinct = prev.distinctGroupsSorted.includes(sample.binId)
        ? prev.distinctGroupsSorted
        : [...prev.distinctGroupsSorted, sample.binId];

      const newActivity: ActivityLogItem = {
        id: `act-${Date.now()}`,
        itemName: sample.name,
        groupName: sample.groupName,
        binName: sample.binName,
        binId: sample.binId,
        ecoEarned: sample.ecoReward,
        timestamp: formatNowTime(),
        isCorrect: true,
      };

      return {
        ...prev,
        ecoBalance: prev.ecoBalance + sample.ecoReward,
        totalEarnedEco: prev.totalEarnedEco + sample.ecoReward,
        totalScans: prev.totalScans + 1,
        correctScans: prev.correctScans + 1,
        classTreeProgress: Math.min(100, prev.classTreeProgress + 1),
        class6AScore: prev.class6AScore + sample.ecoReward,
        distinctGroupsSorted: nextDistinct,
        petBottlesCount: sample.isPetBottle ? prev.petBottlesCount + 1 : prev.petBottlesCount,
        activities: [newActivity, ...prev.activities],
        wasteGroupCounts: {
          ...prev.wasteGroupCounts,
          [sample.binId]: (prev.wasteGroupCounts[sample.binId] ?? 0) + 1,
        },
        todayAddedScans: prev.todayAddedScans + 1,
        todayAddedEco: prev.todayAddedEco + sample.ecoReward,
      };
    });
    pushToast(
      'success',
      `Đã cộng +${sample.ecoReward} ECO! Cây lớp ${SCHOOL_CONFIG.className} tăng thêm 1%.`
    );
  };

  const claimMission = (missionId: string, rewardEco: number, title: string) => {
    setState((prev) => {
      if (prev.claimedMissionIds.includes(missionId)) return prev;
      return {
        ...prev,
        ecoBalance: prev.ecoBalance + rewardEco,
        totalEarnedEco: prev.totalEarnedEco + rewardEco,
        class6AScore: prev.class6AScore + rewardEco,
        claimedMissionIds: [...prev.claimedMissionIds, missionId],
        todayAddedEco: prev.todayAddedEco + rewardEco,
      };
    });
    pushToast('success', `Hoàn thành "${title}"! Đã nhận +${rewardEco} ECO.`);
  };

  const redeemReward = (rewardId: string): boolean => {
    const reward = state.rewards.find((r) => r.id === rewardId);
    if (!reward) {
      pushToast('error', 'Không tìm thấy phần quà này.');
      return false;
    }
    if (reward.stock <= 0) {
      pushToast('error', `Quà "${reward.name}" hiện đã hết hàng.`);
      return false;
    }
    if (state.ecoBalance < reward.cost) {
      pushToast('error', `Số dư ECO chưa đủ để đổi "${reward.name}" (cần ${reward.cost} ECO).`);
      return false;
    }

    setState((prev) => ({
      ...prev,
      ecoBalance: prev.ecoBalance - reward.cost,
      rewards: prev.rewards.map((item) =>
        item.id === rewardId ? { ...item, stock: Math.max(0, item.stock - 1) } : item
      ),
      redemptions: [
        {
          id: `red-${Date.now()}`,
          rewardId: reward.id,
          rewardName: reward.name,
          cost: reward.cost,
          timestamp: formatNowTime(),
        },
        ...prev.redemptions,
      ],
    }));
    pushToast('success', `Đổi "${reward.name}" thành công! Đã trừ ${reward.cost} ECO khả dụng.`);
    return true;
  };

  const resetDemoData = () => {
    const fresh = createInitialState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage error
    }
    pushToast('info', 'Đã đặt lại toàn bộ dữ liệu mẫu về trạng thái ban đầu.');
  };

  const missions: MissionDefinition[] = [
    {
      id: 'sort-3-groups',
      title: 'Phân loại đúng 3 loại rác',
      description: 'Thực hành phân loại đúng 3 nhóm rác khác nhau tại AI Quét rác.',
      rewardEco: 20,
      current: Math.min(3, state.distinctGroupsSorted.length),
      target: 3,
      unit: 'nhóm',
      status: state.claimedMissionIds.includes('sort-3-groups')
        ? 'claimed'
        : state.distinctGroupsSorted.length >= 3
          ? 'claimable'
          : 'in-progress',
    },
    {
      id: 'collect-2-pet',
      title: 'Thu gom 2 chai PET',
      description: 'Phân loại đúng 2 chai nhựa PET vào thùng tái chế nhựa và kim loại.',
      rewardEco: 15,
      current: Math.min(2, state.petBottlesCount),
      target: 2,
      unit: 'chai',
      status: state.claimedMissionIds.includes('collect-2-pet')
        ? 'claimed'
        : state.petBottlesCount >= 2
          ? 'claimable'
          : 'in-progress',
    },
    {
      id: 'streak-7-days',
      title: 'Duy trì chuỗi 7 ngày',
      description: 'Tham gia phân loại rác mỗi ngày liên tục trong tuần học xanh.',
      rewardEco: 30,
      current: Math.min(7, state.greenStreakDays),
      target: 7,
      unit: 'ngày',
      status: state.claimedMissionIds.includes('streak-7-days')
        ? 'claimed'
        : state.greenStreakDays >= 7
          ? 'claimable'
          : 'in-progress',
    },
    {
      id: 'class-tree-75',
      title: `Đưa cây lớp ${SCHOOL_CONFIG.className} đến 75%`,
      description: `Cùng tập thể lớp ${SCHOOL_CONFIG.className} chăm cây ảo đạt mốc 75% trưởng thành.`,
      rewardEco: 40,
      current: Math.min(75, state.classTreeProgress),
      target: 75,
      unit: '%',
      status: state.claimedMissionIds.includes('class-tree-75')
        ? 'claimed'
        : state.classTreeProgress >= 75
          ? 'claimable'
          : 'in-progress',
    },
  ];

  return (
    <EcoContext.Provider
      value={{
        state,
        activeScreen,
        setActiveScreen,
        toasts,
        dismissToast,
        pushToast,
        recordValidSort,
        claimMission,
        redeemReward,
        resetDemoData,
        missions,
      }}
    >
      {children}
    </EcoContext.Provider>
  );
}

export function useEco() {
  const ctx = useContext(EcoContext);
  if (!ctx) {
    throw new Error('useEco must be used inside EcoProvider');
  }
  return ctx;
}
