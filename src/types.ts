export type Lang = 'ru' | 'uk' | 'en';

export type SnowIntensity = 'off' | 'gentle' | 'blizzard';

export type TimezoneOption = 'local' | 'UTC' | 'Europe/Berlin' | 'Europe/Kyiv' | 'Europe/Moscow';

export type PeriodKind = 'campaign' | 'mission' | 'custom';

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
  /** Required watch time in minutes; 0 for the in-game mission. */
  watchMinutes: number;
  /** Festive Tokens granted by this drop (0 for item-only drops). */
  tokens: number;
  /** Non-token reward, e.g. pre-battle directives. */
  item?: LocalizedText;
  icon?: string;
  /** Additional drop available only in extended campaigns (#11, #13). */
  isBonus?: boolean;
}

export interface DropPeriod {
  id: string;
  /** Official campaign number (#1–#16) shown on the calendar. */
  number?: number;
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
  restrictions: LocalizedText;
  cost: number;
  /** null = no purchase limit. */
  maxPurchases: number | null;
  image: string;
  tier?: string;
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
