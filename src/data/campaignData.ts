import { DropMilestone, DropPeriod, LocalizedText, StoreReward } from '../types';
import heroTankImg from '../assets/images/hero_winter_tank_1796049432810.jpg';

// Source of truth: https://worldoftanks.eu/ru/news/live-streams/festive-token-store-winter-2026/
// Store: 30 Nov 11:00 – 18 Jan 11:00 (UTC+2). Drops campaigns switch daily at 18:00 (UTC+2).
export const EVENT_STORE_OPEN_ISO = '2026-11-30T09:00:00Z';
export const EVENT_STORE_CLOSE_ISO = '2027-01-18T09:00:00Z';
export const OFFICIAL_NEWS_URL =
  'https://worldoftanks.eu/ru/news/live-streams/festive-token-store-winter-2026/';
export const TWITCH_WOT_DIRECTORY_URL = 'https://www.twitch.tv/directory/category/world-of-tanks';

/** Maximum Festive Tokens from Twitch Drops (missions excluded). */
export const DROPS_MAX_TOKENS = 120;

const CDN = 'https://eu-wotp.wgcdn.co/dcont/fb/image/';

export const ASSETS = {
  heroTank: heroTankImg,
  festiveToken: `${CDN}festive_token_500x500.png`,
} as const;

type DirectiveKey = 'steadyHand' | 'shellOrganizer' | 'firefighter';

const DIRECTIVES: Record<DirectiveKey, { item: LocalizedText; icon: string }> = {
  steadyHand: {
    item: {
      ru: '5 предбоевых инструкций «Без резких движений»',
      uk: '5 передбойових настанов «Без різких рухів»',
      en: '5 directives: Steady Hand',
    },
    icon: `${CDN}crew_directives_icon_steady_hand.png`,
  },
  shellOrganizer: {
    item: {
      ru: '5 предбоевых инструкций «Разложить снаряды»',
      uk: '5 передбойових настанов «Розкладання снарядів»',
      en: '5 directives: Shell Organizer',
    },
    icon: `${CDN}shell_organizer_600x450.png`,
  },
  firefighter: {
    item: {
      ru: '5 предбоевых инструкций «Искусство сбивать пламя»',
      uk: '5 передбойових настанов «Мистецтво вогнеборця»',
      en: '5 directives: Experienced Firefighter',
    },
    icon: `${CDN}experienced_firefighter_600x450.png`,
  },
};

const DIRECTIVE_CYCLE: DirectiveKey[] = ['steadyHand', 'shellOrganizer', 'firefighter'];

interface CampaignSpec {
  start: string;
  end: string;
  tokens: number;
  bonusTokens?: number;
}

// Official campaigns #1–#16 (times in UTC; 16:00Z = 18:00 UTC+2).
const CAMPAIGNS: CampaignSpec[] = [
  { start: '2026-11-30T16:00:00Z', end: '2026-12-02T16:00:00Z', tokens: 5 },
  { start: '2026-12-02T16:00:00Z', end: '2026-12-04T16:00:00Z', tokens: 5 },
  { start: '2026-12-04T16:00:00Z', end: '2026-12-07T16:00:00Z', tokens: 10 },
  { start: '2026-12-07T16:00:00Z', end: '2026-12-09T16:00:00Z', tokens: 5 },
  { start: '2026-12-09T16:00:00Z', end: '2026-12-11T16:00:00Z', tokens: 5 },
  { start: '2026-12-11T16:00:00Z', end: '2026-12-14T16:00:00Z', tokens: 10 },
  { start: '2026-12-14T16:00:00Z', end: '2026-12-16T16:00:00Z', tokens: 5 },
  { start: '2026-12-16T16:00:00Z', end: '2026-12-18T16:00:00Z', tokens: 5 },
  { start: '2026-12-18T16:00:00Z', end: '2026-12-21T16:00:00Z', tokens: 10 },
  { start: '2026-12-21T16:00:00Z', end: '2026-12-23T16:00:00Z', tokens: 5 },
  { start: '2026-12-23T16:00:00Z', end: '2026-12-28T16:00:00Z', tokens: 5, bonusTokens: 10 },
  { start: '2026-12-28T16:00:00Z', end: '2026-12-30T16:00:00Z', tokens: 5 },
  { start: '2026-12-30T16:00:00Z', end: '2027-01-04T16:00:00Z', tokens: 5, bonusTokens: 10 },
  { start: '2027-01-04T16:00:00Z', end: '2027-01-06T16:00:00Z', tokens: 5 },
  { start: '2027-01-06T16:00:00Z', end: '2027-01-08T16:00:00Z', tokens: 5 },
  { start: '2027-01-08T16:00:00Z', end: '2027-01-11T16:00:00Z', tokens: 10 },
];

function tokensText(count: number): LocalizedText {
  return {
    ru: `${count} праздничных жетонов`,
    uk: `${count} святкових жетонів`,
    en: `${count} Festive Tokens`,
  };
}

function buildCampaign(spec: CampaignSpec, index: number): DropPeriod {
  const number = index + 1;
  const id = `fts-${number}`;
  const directive = DIRECTIVES[DIRECTIVE_CYCLE[index % DIRECTIVE_CYCLE.length]];

  const milestones: DropMilestone[] = [
    {
      id: `${id}-180`,
      watchMinutes: 180,
      tokens: spec.tokens,
      item: tokensText(spec.tokens),
      icon: ASSETS.festiveToken,
    },
    {
      id: `${id}-240`,
      watchMinutes: 240,
      tokens: 0,
      item: directive.item,
      icon: directive.icon,
    },
  ];

  if (spec.bonusTokens) {
    milestones.push({
      id: `${id}-360`,
      watchMinutes: 360,
      tokens: spec.bonusTokens,
      item: tokensText(spec.bonusTokens),
      icon: ASSETS.festiveToken,
      isBonus: true,
    });
  }

  return {
    id,
    number,
    kind: 'campaign',
    title: {
      ru: `Праздничный магазин жетонов №${number}`,
      uk: `Святковий Магазин жетонів № ${number}`,
      en: `Festive Token Store #${number}`,
    },
    description: spec.bonusTokens
      ? {
          ru: 'Продлённая кампания: дополнительный Drop с 10 жетонами за 360 минут просмотра.',
          uk: 'Подовжена кампанія: додатковий Drop із 10 жетонами за 360 хвилин перегляду.',
          en: 'Extended campaign: an additional Drop with 10 tokens after 360 minutes.',
        }
      : {
          ru: 'Смотрите любые трансляции World of Tanks с подключёнными Drops.',
          uk: 'Дивіться будь-яку трансляцію World of Tanks з активними Drops.',
          en: 'Watch any Drops-enabled World of Tanks stream.',
        },
    startIso: spec.start,
    endIso: spec.end,
    milestones,
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  };
}

export const MISSION_PERIOD: DropPeriod = {
  id: 'fts-mission',
  kind: 'mission',
  title: {
    ru: 'Боевая задача Праздничного магазина жетонов',
    uk: 'Завдання святкового Магазину жетонів',
    en: 'Festive Token Store Mission',
  },
  description: {
    ru: 'Не хватает на следующую награду? Выходите в бой на праздниках и заработайте ещё пять праздничных жетонов за выполнение этой дополнительной задачи.',
    uk: 'Трохи не вистачає на наступну нагороду? Вирушайте в бій на свята й здобувайте ще п\'ять святкових жетонів за це додаткове завдання.',
    en: 'A little short of your next reward? Head into battle during the holiday break and earn five more Festive Tokens with this extra mission.',
  },
  startIso: '2026-12-28T09:00:00Z',
  endIso: '2027-01-04T09:00:00Z',
  milestones: [
    {
      id: 'fts-mission-m1',
      watchMinutes: 0,
      tokens: 5,
      item: tokensText(5),
      icon: ASSETS.festiveToken,
    },
  ],
  streamUrl: OFFICIAL_NEWS_URL,
};

export const DEFAULT_PERIODS: DropPeriod[] = [...CAMPAIGNS.map(buildCampaign), MISSION_PERIOD];

const VEHICLE_RESTRICTION: LocalizedText = {
  ru: 'Один раз на аккаунт. Нельзя получить, если машина уже есть на аккаунте; компенсация не предусмотрена.',
  uk: 'Один раз на акаунт. Не можна отримати, якщо ви вже маєте цю машину — компенсація не надається.',
  en: 'Once per account. Cannot be redeemed if the vehicle is already owned; no compensation is available.',
};

const ONCE_PER_ACCOUNT: LocalizedText = {
  ru: 'Один раз на аккаунт.',
  uk: 'Один раз на акаунт.',
  en: 'Once per account.',
};

const NO_RESTRICTIONS: LocalizedText = {
  ru: 'Без ограничений.',
  uk: 'Без обмежень.',
  en: 'No restrictions.',
};

// Rewards table from the official "Подробности / Details" popup.
export const STORE_REWARDS: StoreReward[] = [
  {
    id: 'cs-52-c',
    category: 'vehicles',
    tier: 'VIII',
    name: { ru: 'CS-52 C', uk: 'CS-52 C', en: 'CS-52 C' },
    subtitle: {
      ru: 'Премиум машина · VIII уровень · Польша',
      uk: 'Преміум машина · VIII рівень · Польща',
      en: 'Premium vehicle · Tier VIII · Poland',
    },
    restrictions: VEHICLE_RESTRICTION,
    cost: 80,
    maxPurchases: 1,
    image: `${CDN}360x270_premium_vehicle_cs-52_c.png`,
    highlight: true,
  },
  {
    id: 'object-kust',
    category: 'vehicles',
    tier: 'VIII',
    name: { ru: 'Объект «Куст»', uk: 'Об’єкт «Кущ»', en: 'Object Kust' },
    subtitle: {
      ru: 'Премиум машина · VIII уровень · СССР',
      uk: 'Преміум машина · VIII рівень · СРСР',
      en: 'Premium vehicle · Tier VIII · U.S.S.R.',
    },
    restrictions: VEHICLE_RESTRICTION,
    cost: 80,
    maxPurchases: 1,
    image: `${CDN}360x270_premium_vehicle_object_kust.png`,
    highlight: true,
  },
  {
    id: 'gsor-the-tank',
    category: 'vehicles',
    tier: 'IX',
    name: {
      ru: 'GSOR the TANK + 2D-стиль «Праздничное настроение»',
      uk: 'GSOR the TANK + 2D-стиль «Святковий настрій»',
      en: 'GSOR the TANK + "Festive Cheer" 2D style',
    },
    subtitle: {
      ru: 'Наградная машина · IX уровень · Великобритания',
      uk: 'Нагородна техніка · IX рівень · Велика Британія',
      en: 'Reward vehicle · Tier IX · U.K.',
    },
    restrictions: VEHICLE_RESTRICTION,
    cost: 70,
    maxPurchases: 1,
    image: `${CDN}360x270_reward_vehicle_gsor_the_tank_+_2d_style_festive_cheer.png`,
  },
  {
    id: 'patton-the-tank',
    category: 'vehicles',
    tier: 'IX',
    name: {
      ru: 'Patton the Tank + 2D-стиль «Рождественский подарок»',
      uk: 'Patton the Tank + 2D-стиль «Вриваймося в Різдво»',
      en: 'Patton the Tank + "Roll Into Christmas" 2D style',
    },
    subtitle: {
      ru: 'Наградная машина · IX уровень · США',
      uk: 'Нагородна техніка · IX рівень · США',
      en: 'Reward vehicle · Tier IX · U.S.A.',
    },
    restrictions: VEHICLE_RESTRICTION,
    cost: 70,
    maxPurchases: 1,
    image: `${CDN}360x270_reward_vehicle_patton_the_tank_+_2d_style_roll_into_christmas.png`,
  },
  {
    id: 'nightfrost-searchlight',
    category: 'styles',
    name: {
      ru: '2D-стиль «Ночной мороз» + 3D-объект «Передвижной прожектор»',
      uk: '2D-стиль «Нічний мороз» + 3D-обвіс «Переносний прожектор»',
      en: '"Nightfrost" 2D style + "Mobile Searchlight" 3D attachment',
    },
    subtitle: {
      ru: '2D-стиль + 3D-объект',
      uk: '2D-стиль + 3D-обвіс',
      en: '2D style + 3D attachment',
    },
    restrictions: ONCE_PER_ACCOUNT,
    cost: 30,
    maxPurchases: 1,
    image: `${CDN}360x270_2d_style_nightfrost_+_3d_attachment_mobile_searchlight_1v.png`,
    highlight: true,
  },
  {
    id: 'panettone-gingerbread',
    category: 'styles',
    name: {
      ru: '2D-стиль «Десертный десант» + 3D-объект «Пряничный отряд»',
      uk: '2D-стиль «Парад панетоне» + 3D-обвіс «Пряниковий екіпаж»',
      en: '"Panettone Parade" 2D style + "Gingerbread Crew" 3D attachment',
    },
    subtitle: {
      ru: '2D-стиль + 3D-объект',
      uk: '2D-стиль + 3D-обвіс',
      en: '2D style + 3D attachment',
    },
    restrictions: ONCE_PER_ACCOUNT,
    cost: 30,
    maxPurchases: 1,
    image: `${CDN}360x270_2d_style_panettone_parade_+_3d_attachment_gingerbread_crew_1v.png`,
  },
  {
    id: 'fireworks-style',
    category: 'styles',
    name: { ru: '2D-стиль «Фейерверк»', uk: '2D-стиль «Феєрверки»', en: '2D style: "Fireworks"' },
    subtitle: { ru: '2D-стиль', uk: '2D-стиль', en: '2D style' },
    restrictions: NO_RESTRICTIONS,
    cost: 20,
    maxPurchases: null,
    image: `${CDN}360x270_2d_style_fireworks_(id__31014).png`,
  },
  {
    id: 'red-hat-battalion-style',
    category: 'styles',
    name: {
      ru: '2D-стиль «Батальон "Красный колпак"»',
      uk: '2D-стиль «Батальйон "Червоний ковпак"»',
      en: '2D style: "Red Hat Battalion"',
    },
    subtitle: { ru: '2D-стиль', uk: '2D-стиль', en: '2D style' },
    restrictions: NO_RESTRICTIONS,
    cost: 20,
    maxPurchases: null,
    image: `${CDN}360x270_2d_style_red_hat_battalion_(id__450).png`,
  },
  {
    id: 'santa-krampowski-commanders',
    category: 'commanders',
    name: {
      ru: 'Командиры: Санта-Клаус + Чарльз Крамповски',
      uk: 'Командири: Санта Клаус + Чарльз Крамповські',
      en: 'Commanders: Santa Claus + Charles Krampowski',
    },
    subtitle: {
      ru: '1 Санта-Клаус + 1 Чарльз Крамповски',
      uk: '1 Санта Клаус + 1 Чарльз Крамповські',
      en: '1 Santa Claus + 1 Charles Krampowski',
    },
    restrictions: ONCE_PER_ACCOUNT,
    cost: 10,
    maxPurchases: 1,
    image: `${CDN}360x270_commander_santa_claus_+_commander_charles_krampowski.png`,
  },
  {
    id: 'wot-premium-1day',
    category: 'supplies',
    name: {
      ru: '1 день Танкового премиум аккаунта',
      uk: '1 день Танкового преміум акаунту',
      en: '1 day of WoT Premium Account',
    },
    subtitle: { ru: 'Премиум аккаунт', uk: 'Преміум акаунт', en: 'Premium Account' },
    restrictions: ONCE_PER_ACCOUNT,
    cost: 10,
    maxPurchases: 1,
    image: `${CDN}wafentrager_26_wot_premium_account_day.png`,
  },
  {
    id: 'personal-reserves',
    category: 'supplies',
    name: {
      ru: 'Личные резервы: 2× +100% к боевому опыту и 2× +300% к свободному опыту и опыту экипажа',
      uk: 'Особисті резерви: 2× +100% до бойового досвіду та 2× +300% до вільного досвіду й досвіду екіпажу',
      en: 'Personal Reserves: 2× +100% Combat XP and 2× +300% Free and Crew XP',
    },
    subtitle: {
      ru: 'На 1 ч · срок действия 7 дней',
      uk: 'На 1 год · закінчуються через 7 днів',
      en: '1 h each · expire after 7 days',
    },
    restrictions: {
      ru: 'Три раза на аккаунт. Резервы можно использовать только в течение 7 дней после получения.',
      uk: 'Тричі на акаунт. Термін дії резервів закінчиться через 7 днів після отримання.',
      en: 'Three times per account. Reserves expire 7 days after receipt.',
    },
    cost: 5,
    maxPurchases: 3,
    image: `${CDN}booster_standard_xp_expirable_450x450.png`,
  },
  {
    id: 'consumables-pack',
    category: 'supplies',
    name: {
      ru: 'Снаряжение: 5 Больших ремкомплектов, 5 Больших аптечек, 5 Автоматических огнетушителей',
      uk: 'Спорядження: 5 великих ремкомплектів, 5 великих аптечок, 5 автоматичних вогнегасників',
      en: 'Consumables: 5 Large Repair Kits, 5 Large First Aid Kits, 5 Automatic Fire Extinguishers',
    },
    subtitle: { ru: 'Снаряжение', uk: 'Спорядження', en: 'Consumables' },
    restrictions: {
      ru: 'Пять раз на аккаунт.',
      uk: 'П\'ять разів на акаунт.',
      en: 'Five times per account.',
    },
    cost: 5,
    maxPurchases: 5,
    image: `${CDN}tmb/largerepairkit_25x.png`,
  },
];

export function getPeriodMaxTokens(period: DropPeriod): number {
  return period.milestones.reduce((sum, m) => sum + m.tokens, 0);
}

export function isRewardLimitReached(reward: StoreReward, bought: number): boolean {
  return reward.maxPurchases !== null && bought >= reward.maxPurchases;
}
