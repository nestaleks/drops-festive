export type Lang = 'ru' | 'uk' | 'en';

export type SnowIntensity = 'off' | 'gentle' | 'blizzard';

export type TimezoneOption = 'local' | 'UTC' | 'Europe/Berlin' | 'Europe/Kyiv' | 'Europe/Moscow';

export type PeriodKind = 'weekday' | 'weekend' | 'mission';

export type PeriodStatus = 'live' | 'upcoming' | 'ended';

export type NavTab = 'calendar' | 'rewards' | 'notifications' | 'profile';

export type NotificationLeadMinutes = 0 | 15 | 60 | 1440;

export interface LocalizedText {
  ru: string;
  uk: string;
  en: string;
}

export interface DropMilestone {
  id: string;
  watchMinutes: number;
  tokens: number;
  bonusItem?: LocalizedText;
}

export interface DropPeriod {
  id: string;
  week: number;
  kind: PeriodKind;
  title: LocalizedText;
  description: LocalizedText;
  startIso: string;
  endIso: string;
  milestones: DropMilestone[];
  streamUrl: string;
  isCustom?: boolean;
}

export type RewardCategory = 'vehicles' | 'styles' | 'commanders' | 'supplies';

export interface StoreReward {
  id: string;
  category: RewardCategory;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  cost: number;
  maxPurchases: number;
  image: string;
  highlight?: boolean;
}

export interface PushLogEntry {
  id: string;
  timestampIso: string;
  title: string;
  body: string;
  periodId?: string;
  channel: 'push' | 'in-app';
  read: boolean;
}

export interface NotificationSettings {
  enabled: boolean;
  leadMinutes: NotificationLeadMinutes[];
  soundEnabled: boolean;
  storeCloseReminder: boolean;
  mutedPeriodIds: string[];
}

export interface UserProfile {
  nickname: string;
  server: 'EU' | 'NA' | 'ASIA';
  twitchLinked: boolean;
  lang: Lang;
  timezone: TimezoneOption;
  snowIntensity: SnowIntensity;
}

export interface PersistedTrackerState {
  claimedMilestoneIds: string[];
  redeemedRewards: Record<string, number>;
  wishlistRewardIds: string[];
  customPeriods: DropPeriod[];
  notifications: NotificationSettings;
  pushLog: PushLogEntry[];
  firedTriggerKeys: string[];
  profile: UserProfile;
}
