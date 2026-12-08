export type ScreenId =
  | 'home'
  | 'scanner'
  | 'achievements'
  | 'leaderboard'
  | 'statistics'
  | 'missions'
  | 'rewards'
  | 'profile';

export type WasteGroupId = 'nhua-kim-loai' | 'giay-bia' | 'huu-co' | 'nguy-hai';

export interface WasteBin {
  id: WasteGroupId;
  name: string;
  shortName: string;
  color: string;
  bgTint: string;
  borderColor: string;
  description: string;
}

export interface WasteSample {
  id: string;
  name: string;
  material: string;
  groupName: string;
  binId: WasteGroupId;
  binName: string;
  guide: string;
  ecoReward: number;
  isPetBottle?: boolean;
}

export interface ActivityLogItem {
  id: string;
  itemName: string;
  groupName: string;
  binName: string;
  binId: WasteGroupId;
  ecoEarned: number;
  timestamp: string;
  isCorrect: boolean;
}

export interface RewardItem {
  id: string;
  name: string;
  cost: number;
  stock: number;
  category: string;
  description: string;
}

export interface RedemptionRecord {
  id: string;
  rewardId: string;
  rewardName: string;
  cost: number;
  timestamp: string;
}

export interface IoTStation {
  id: string;
  name: string;
  groupName: string;
  binId: WasteGroupId;
  location: string;
  fillPercent: number;
}

export type StatsPeriod = 'week' | 'month' | 'school';

export interface EcoAppState {
  ecoBalance: number;
  totalEarnedEco: number;
  totalScans: number;
  correctScans: number;
  greenStreakDays: number;
  classTreeProgress: number;
  class6AScore: number;
  distinctGroupsSorted: WasteGroupId[];
  petBottlesCount: number;
  claimedMissionIds: string[];
  activities: ActivityLogItem[];
  rewards: RewardItem[];
  redemptions: RedemptionRecord[];
  wasteGroupCounts: Record<WasteGroupId, number>;
  todayAddedScans: number;
  todayAddedEco: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}
