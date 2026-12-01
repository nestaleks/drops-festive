import { DropPeriod, StoreReward } from '../types';
import heroTankImg from '../assets/images/hero_winter_tank_1796049432810.jpg';
import nightfrostStyleImg from '../assets/images/reward_nightfrost_style_1796049433618.jpg';
import premiumTankImg from '../assets/images/reward_premium_tank_1796049436506.jpg';
import winterCommanderImg from '../assets/images/reward_winter_commander_1796049435239.jpg';
import supplyCrateImg from '../assets/images/reward_supply_crate_1796049436145.jpg';

export const EVENT_STORE_OPEN_ISO = '2026-11-30T09:00:00Z';
export const EVENT_STORE_CLOSE_ISO = '2027-01-18T09:00:00Z';
export const OFFICIAL_NEWS_URL =
  'https://worldoftanks.eu/ru/news/live-streams/festive-token-store-winter-2026/';
export const TWITCH_WOT_DIRECTORY_URL = 'https://www.twitch.tv/directory/category/world-of-tanks';

export const ASSETS = {
  heroTank: heroTankImg,
  nightfrostStyle: nightfrostStyleImg,
  premiumTank: premiumTankImg,
  winterCommander: winterCommanderImg,
  supplyCrate: supplyCrateImg,
} as const;

function makeStandardMilestones(prefix: string): DropPeriod['milestones'] {
  return [
    {
      id: `${prefix}-m1`,
      watchMinutes: 60,
      tokens: 2,
      bonusItem: {
        ru: '1× Предбоевая инструкция',
        uk: '1× Передбойова інструкція',
        en: '1× Pre-Battle Directive',
      },
    },
    {
      id: `${prefix}-m2`,
      watchMinutes: 120,
      tokens: 3,
      bonusItem: {
        ru: '2× Предбоевые инструкции',
        uk: '2× Передбойові інструкції',
        en: '2× Pre-Battle Directives',
      },
    },
    {
      id: `${prefix}-m3`,
      watchMinutes: 180,
      tokens: 5,
      bonusItem: {
        ru: 'Праздничный контейнер снабжения',
        uk: 'Святковий контейнер постачання',
        en: 'Festive Supply Drop',
      },
    },
  ];
}

export const DEFAULT_PERIODS: DropPeriod[] = [
  {
    id: 'w1-weekday',
    week: 1,
    kind: 'weekday',
    title: {
      ru: 'Неделя 1 · Будние трансляции',
      uk: 'Тиждень 1 · Будні трансляції',
      en: 'Week 1 · Weekday Drops',
    },
    description: {
      ru: 'Стартовый период Festive Token Store Winter 2026. Смотрите любые трансляции с активными Twitch Drops.',
      uk: 'Стартовий період Festive Token Store Winter 2026. Дивіться будь-які трансляції з активними Twitch Drops.',
      en: 'Opening period of the Festive Token Store Winter 2026. Watch any Drops-enabled World of Tanks streams.',
    },
    startIso: '2026-11-30T09:00:00Z',
    endIso: '2026-12-04T09:00:00Z',
    milestones: makeStandardMilestones('w1-wd'),
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  },
  {
    id: 'w1-weekend',
    week: 1,
    kind: 'weekend',
    title: {
      ru: 'Неделя 1 · Выходные трансляции',
      uk: 'Тиждень 1 · Вихідні трансляції',
      en: 'Week 1 · Weekend Drops',
    },
    description: {
      ru: 'Первые праздничные выходные Holiday Ops. Соберите ещё 10 жетонов за просмотр стримов до утра понедельника.',
      uk: 'Перші святкові вихідні Holiday Ops. Зберіть ще 10 жетонів за перегляд стрімів до ранку понеділка.',
      en: 'First Holiday Ops weekend wave. Collect 10 additional tokens from participating streams before Monday morning.',
    },
    startIso: '2026-12-04T09:00:00Z',
    endIso: '2026-12-07T09:00:00Z',
    milestones: makeStandardMilestones('w1-we'),
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  },
  {
    id: 'w2-weekday',
    week: 2,
    kind: 'weekday',
    title: {
      ru: 'Неделя 2 · Будние трансляции',
      uk: 'Тиждень 2 · Будні трансляції',
      en: 'Week 2 · Weekday Drops',
    },
    description: {
      ru: 'Вторая неделя зимнего марафона Twitch Drops. Обязательно заберите награды в инвентаре Twitch.',
      uk: 'Другий тиждень зимового марафону Twitch Drops. Обовʼязково заберіть нагороди в інвентарі Twitch.',
      en: 'Second week of the Winter Twitch Drops campaign. Remember to claim each drop in your Twitch Inventory.',
    },
    startIso: '2026-12-07T09:00:00Z',
    endIso: '2026-12-11T09:00:00Z',
    milestones: makeStandardMilestones('w2-wd'),
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  },
  {
    id: 'w2-weekend',
    week: 2,
    kind: 'weekend',
    title: {
      ru: 'Неделя 2 · Выходные трансляции',
      uk: 'Тиждень 2 · Вихідні трансляції',
      en: 'Week 2 · Weekend Drops',
    },
    description: {
      ru: 'Выходная серия Drops — после завершения этого периода суммарно доступно уже 40 жетонов.',
      uk: 'Вихідна серія Drops — після завершення цього періоду сумарно доступно вже 40 жетонів.',
      en: 'Weekend Drops batch — reaching this milestone puts up to 40 cumulative tokens in your vault.',
    },
    startIso: '2026-12-11T09:00:00Z',
    endIso: '2026-12-14T09:00:00Z',
    milestones: makeStandardMilestones('w2-we'),
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  },
  {
    id: 'w3-weekday',
    week: 3,
    kind: 'weekday',
    title: {
      ru: 'Неделя 3 · Будние трансляции',
      uk: 'Тиждень 3 · Будні трансляції',
      en: 'Week 3 · Weekday Drops',
    },
    description: {
      ru: 'Экватор кампании: стабильный набор из 10 праздничных жетонов и предбоевых инструкций.',
      uk: 'Екватор кампанії: стабільний набір із 10 святкових жетонів і передбойових інструкцій.',
      en: 'Mid-campaign stride: collect another 10 Festive Tokens and pre-battle directives across weekday streams.',
    },
    startIso: '2026-12-14T09:00:00Z',
    endIso: '2026-12-18T09:00:00Z',
    milestones: makeStandardMilestones('w3-wd'),
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  },
  {
    id: 'w3-weekend',
    week: 3,
    kind: 'weekend',
    title: {
      ru: 'Неделя 3 · Выходные трансляции',
      uk: 'Тиждень 3 · Вихідні трансляції',
      en: 'Week 3 · Weekend Drops',
    },
    description: {
      ru: 'Предпраздничный уикенд — половина всех трансляционных жетонов кампании (60 из 120).',
      uk: 'Передсвятковий вікенд — половина всіх трансляційних жетонів кампанії (60 зі 120).',
      en: 'Pre-holiday weekend wave — reaches the halfway mark of 60 out of 120 stream tokens.',
    },
    startIso: '2026-12-18T09:00:00Z',
    endIso: '2026-12-21T09:00:00Z',
    milestones: makeStandardMilestones('w3-we'),
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  },
  {
    id: 'w4-weekday',
    week: 4,
    kind: 'weekday',
    title: {
      ru: 'Неделя 4 · Будние трансляции',
      uk: 'Тиждень 4 · Будні трансляції',
      en: 'Week 4 · Weekday Drops',
    },
    description: {
      ru: 'Рождественская неделя трансляций на официальных и партнёрских каналах World of Tanks.',
      uk: 'Різдвяний тиждень трансляцій на офіційних та партнерських каналах World of Tanks.',
      en: 'Holiday week weekday drops across official and community World of Tanks broadcasts.',
    },
    startIso: '2026-12-21T09:00:00Z',
    endIso: '2026-12-25T09:00:00Z',
    milestones: makeStandardMilestones('w4-wd'),
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  },
  {
    id: 'w4-weekend',
    week: 4,
    kind: 'weekend',
    title: {
      ru: 'Неделя 4 · Праздничный уикенд',
      uk: 'Тиждень 4 · Святковий вікенд',
      en: 'Week 4 · Holiday Weekend Drops',
    },
    description: {
      ru: 'Праздничный этап конца декабря — достаточная база для покупки премиум-техники VIII уровня.',
      uk: 'Святковий етап кінця грудня — достатня база для отримання преміум-техніки VIII рівня.',
      en: 'Festive late-December wave — collecting consistently up to here unlocks top Tier VIII bundles.',
    },
    startIso: '2026-12-25T09:00:00Z',
    endIso: '2026-12-28T09:00:00Z',
    milestones: makeStandardMilestones('w4-we'),
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  },
  {
    id: 'w5-weekday',
    week: 5,
    kind: 'weekday',
    title: {
      ru: 'Неделя 5 · Новогодние будни',
      uk: 'Тиждень 5 · Новорічні будні',
      en: 'Week 5 · New Year Weekday Drops',
    },
    description: {
      ru: 'Новогодняя серия трансляций. Не забудьте параллельно выполнить особую боевую задачу на +5 жетонов.',
      uk: 'Новорічна серія трансляцій. Не забудьте паралельно виконати особливе бойове завдання на +5 жетонів.',
      en: 'New Year weekday series. Runs alongside the special in-game catch-up mission for +5 bonus tokens.',
    },
    startIso: '2026-12-28T09:00:00Z',
    endIso: '2027-01-01T09:00:00Z',
    milestones: makeStandardMilestones('w5-wd'),
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  },
  {
    id: 'w5-catchup-mission',
    week: 5,
    kind: 'mission',
    title: {
      ru: 'Бонусная боевая задача · +5 жетонов',
      uk: 'Бонусне бойове завдання · +5 жетонів',
      en: 'Catch-Up Combat Mission · +5 Tokens',
    },
    description: {
      ru: 'Специальная внутриигровая задача (28 дек – 4 янв), дающая 5 дополнительных праздничных жетонов напрямую в Ангар.',
      uk: 'Спеціальне внутрішньоігрове завдання (28 груд – 4 січ), що додає 5 святкових жетонів напряму в Ангар.',
      en: 'Special in-game battle mission (Dec 28 – Jan 4) awarding 5 extra Festive Tokens directly to your Garage.',
    },
    startIso: '2026-12-28T09:00:00Z',
    endIso: '2027-01-04T09:00:00Z',
    milestones: [
      {
        id: 'w5-mission-m1',
        watchMinutes: 0,
        tokens: 5,
        bonusItem: {
          ru: 'Внутриигровая боевая задача в Ангаре',
          uk: 'Внутрішньоігрове бойове завдання в Ангарі',
          en: 'In-game combat mission completion',
        },
      },
    ],
    streamUrl: OFFICIAL_NEWS_URL,
  },
  {
    id: 'w5-weekend',
    week: 5,
    kind: 'weekend',
    title: {
      ru: 'Неделя 5 · Новогодние выходные',
      uk: 'Тиждень 5 · Новорічні вихідні',
      en: 'Week 5 · New Year Weekend Drops',
    },
    description: {
      ru: 'Первые выходные 2027 года — ещё 10 жетонов на ваш счёт перед финальной неделей.',
      uk: 'Перші вихідні 2027 року — ще 10 жетонів на ваш рахунок перед фінальним тижнем.',
      en: 'First weekend of 2027 — claim 10 more tokens heading into the final broadcast week.',
    },
    startIso: '2027-01-01T09:00:00Z',
    endIso: '2027-01-04T09:00:00Z',
    milestones: makeStandardMilestones('w5-we'),
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  },
  {
    id: 'w6-weekday',
    week: 6,
    kind: 'weekday',
    title: {
      ru: 'Неделя 6 · Финальные будни',
      uk: 'Тиждень 6 · Фінальні будні',
      en: 'Week 6 · Final Weekday Drops',
    },
    description: {
      ru: 'Предпоследний период получения жетонов через Twitch Drops. Проверьте список желаемых наград.',
      uk: 'Передостанній період отримання жетонів через Twitch Drops. Перевірте список бажаних нагород.',
      en: 'Penultimate Twitch Drops collection window. Review your wishlist budget before the finale.',
    },
    startIso: '2027-01-04T09:00:00Z',
    endIso: '2027-01-08T09:00:00Z',
    milestones: makeStandardMilestones('w6-wd'),
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  },
  {
    id: 'w6-weekend',
    week: 6,
    kind: 'weekend',
    title: {
      ru: 'Неделя 6 · Финальный уикенд Drops',
      uk: 'Тиждень 6 · Фінальний вікенд Drops',
      en: 'Week 6 · Final Weekend Drops',
    },
    description: {
      ru: 'Заключительный шанс заработать 10 жетонов! Магазин останется открыт до 18 января 09:00 UTC.',
      uk: 'Заключний шанс заробити 10 жетонів! Магазин залишиться відкритим до 18 січня 09:00 UTC.',
      en: 'Last chance to earn 10 Twitch Drops tokens! The in-game store remains open until Jan 18, 09:00 UTC.',
    },
    startIso: '2027-01-08T09:00:00Z',
    endIso: '2027-01-11T09:00:00Z',
    milestones: makeStandardMilestones('w6-we'),
    streamUrl: TWITCH_WOT_DIRECTORY_URL,
  },
];

export const STORE_REWARDS: StoreReward[] = [
  {
    id: 'tier8-holiday-bundle',
    category: 'vehicles',
    name: {
      ru: 'Премиум-танк VIII ур. + 2D-стиль',
      uk: 'Преміум-танк VIII рів. + 2D-стиль',
      en: 'Tier VIII Holiday Premium Bundle',
    },
    subtitle: {
      ru: 'Техника прошлых Новогодних наступлений · Слот в Ангаре',
      uk: 'Техніка минулих Святкових наступів · Слот в Ангарі',
      en: 'Past Holiday Ops Vehicle · Matching 2D Style & Slot',
    },
    description: {
      ru: 'Главная награда магазина «Поставки из тыла»: премиум-машина VIII уровня в комплекте с тематическим 2D-стилем и экипажем.',
      uk: 'Головна нагорода магазину «Постачання з тилу»: преміум-машина VIII рівня в комплекті з тематичним 2D-стилем та екіпажем.',
      en: 'Flagship Supplies from the Rear reward: Tier VIII Premium vehicle bundled with its signature Holiday Ops 2D style and Garage slot.',
    },
    cost: 75,
    maxPurchases: 1,
    image: ASSETS.premiumTank,
    highlight: true,
  },
  {
    id: 'nightfrost-2d-style',
    category: 'styles',
    name: {
      ru: '2D-стиль «Ночной иней» (Nightfrost)',
      uk: '2D-стиль «Нічний іній» (Nightfrost)',
      en: '«Nightfrost» 2D Style',
    },
    subtitle: {
      ru: 'Новый эксклюзив Зимы 2026 · Для любой техники',
      uk: 'Новий ексклюзив Зими 2026 · Для будь-якої техніки',
      en: 'New Winter 2026 Exclusive · All-Vehicle Style',
    },
    description: {
      ru: 'Новый всесезонный зимний камуфляж с кристаллическими ледяными узорами и глубоким тёмно-синим металликом.',
      uk: 'Новий всесезонний зимовий камуфляж із кристалічними крижаними візерунками та глибоким темно-синім металіком.',
      en: 'Brand-new crystalline frost 2D camouflage featuring dark midnight armor plating and glacial cyan rime geometry.',
    },
    cost: 25,
    maxPurchases: 1,
    image: ASSETS.nightfrostStyle,
    highlight: true,
  },
  {
    id: 'holiday-havoc-commander',
    category: 'commanders',
    name: {
      ru: 'Командир Holiday Havoc',
      uk: 'Командир Holiday Havoc',
      en: 'Holiday Havoc Commander',
    },
    subtitle: {
      ru: 'Нулевой навык «Боевое братство» + опыт на 2 навыка',
      uk: 'Нульова навичка «Бойове братерство» + досвід на 2 навички',
      en: 'Zero-Perk Brothers in Arms + 2 Skill XP',
    },
    description: {
      ru: 'Особый событийный командир с уникальной озвучкой и достаточным опытом для мгновенного изучения дополнительных навыков.',
      uk: 'Особливий подієвий командир з унікальним озвученням та досвідом для миттєвого вивчення додаткових навичок.',
      en: 'Special event commander featuring custom voiceover and enough crew XP to train two additional skills right away.',
    },
    cost: 30,
    maxPurchases: 1,
    image: ASSETS.winterCommander,
    highlight: true,
  },
  {
    id: 'tier7-reward-vehicle',
    category: 'vehicles',
    name: {
      ru: 'Наградная машина VII ур. + Стиль',
      uk: 'Нагородна машина VII рів. + Стиль',
      en: 'Tier VII Festive Reward Vehicle',
    },
    subtitle: {
      ru: 'Коллекционный набор прошлых сезонов',
      uk: 'Колекційний набір минулих сезонів',
      en: 'Classic Holiday Ops Collector Bundle',
    },
    description: {
      ru: 'Наградной танк VII уровня с сезонным внешним видом и слотом в Ангаре — отличный выбор, если уже накоплено 55 жетонов.',
      uk: 'Нагородний танк VII рівня із сезонним зовнішнім виглядом та слотом в Ангарі — чудовий вибір за 55 жетонів.',
      en: 'Tier VII festive vehicle paired with its matching seasonal style and Garage slot.',
    },
    cost: 55,
    maxPurchases: 1,
    image: ASSETS.premiumTank,
  },
  {
    id: 'winter-vanguard-commander',
    category: 'commanders',
    name: {
      ru: 'Командир «Зимний авангард»',
      uk: 'Командир «Зимовий авангард»',
      en: 'Winter Vanguard Commander',
    },
    subtitle: {
      ru: 'Подходит для любой нации · «Боевое братство»',
      uk: 'Підходить для будь-якої нації · «Бойове братерство»',
      en: 'Recruitable for Any Nation · Brothers in Arms',
    },
    description: {
      ru: 'Универсальный командир для переобучения на любую технику без ограничений по нации.',
      uk: 'Універсальний командир для перенавчання на будь-яку техніку без обмежень за нацією.',
      en: 'Recruitable universal commander ready to lead any nation with pre-trained Brothers in Arms.',
    },
    cost: 25,
    maxPurchases: 1,
    image: ASSETS.winterCommander,
  },
  {
    id: 'classic-holiday-style',
    category: 'styles',
    name: {
      ru: 'Набор 2D-стилей прошлых лет',
      uk: 'Набір 2D-стилів минулих років',
      en: 'Past Holiday Ops 2D Style Pack',
    },
    subtitle: {
      ru: 'Сезонная кастомизация · До 2 покупок',
      uk: 'Сезонна кастомізація · До 2 покупок',
      en: 'Seasonal Customization · Limit 2',
    },
    description: {
      ru: 'Подборка редких зимних 2D-стилей из предыдущих выпусков «Новогоднего наступления».',
      uk: 'Добірка рідкісних зимових 2D-стилів із попередніх випусків «Святкового наступу».',
      en: 'Curated winter 2D style from previous Holiday Ops collections.',
    },
    cost: 15,
    maxPurchases: 2,
    image: ASSETS.nightfrostStyle,
  },
  {
    id: 'wot-premium-3days',
    category: 'supplies',
    name: {
      ru: '3 дня Танкового премиум аккаунта',
      uk: '3 дні Танкового преміум акаунта',
      en: '3 Days of WoT Premium Account',
    },
    subtitle: {
      ru: '+50% к опыту и кредитам · До 2 покупок',
      uk: '+50% до досвіду і кредитів · До 2 покупок',
      en: '+50% Credits & Battle XP · Limit 2',
    },
    description: {
      ru: 'Ускорьте фарм серебра и прокачку ветки во время праздничных бонусов Holiday Ops.',
      uk: 'Прискорте фарм срібла та прокачування гілки під час святкових бонусів Holiday Ops.',
      en: 'Boost credits, battle XP, and manageable bonus multipliers during Holiday Ops.',
    },
    cost: 15,
    maxPurchases: 2,
    image: ASSETS.supplyCrate,
  },
  {
    id: 'directives-crew-bundle',
    category: 'supplies',
    name: {
      ru: 'Набор инструкций и учебник экипажа',
      uk: 'Набір інструкцій та підручник екіпажу',
      en: 'Directives & Training Guide Bundle',
    },
    subtitle: {
      ru: 'Предбоевые инструкции + 100 000 опыта экипажу',
      uk: 'Передбойові інструкції + 100 000 досвіду екіпажу',
      en: 'Pre-Battle Directives + 100,000 Crew XP',
    },
    description: {
      ru: 'Полезный комплект для усиления экипажа и расхода остаточных жетонов.',
      uk: 'Корисний комплект для посилення екіпажу та витрати залишкових жетонів.',
      en: 'High-value combat directives paired with a universal crew training manual.',
    },
    cost: 10,
    maxPurchases: 3,
    image: ASSETS.supplyCrate,
  },
  {
    id: 'winter-reserves-crate',
    category: 'supplies',
    name: {
      ru: 'Зимний контейнер резервов',
      uk: 'Зимовий контейнер резервів',
      en: 'Winter Personal Reserves Crate',
    },
    subtitle: {
      ru: '5× личных резервов + снаряжение · До 6 покупок',
      uk: '5× особистих резервів + спорядження · До 6 покупок',
      en: '5× Personal Reserves + Consumables · Limit 6',
    },
    description: {
      ru: 'Идеальный способ потратить последние 5–10 жетонов перед закрытием магазина 18 января.',
      uk: 'Ідеальний спосіб витратити останні 5–10 жетонів перед закриттям магазину 18 січня.',
      en: 'Best way to spend remaining tokens before the Festive Token Store closes on January 18.',
    },
    cost: 5,
    maxPurchases: 6,
    image: ASSETS.supplyCrate,
  },
];

export function getPeriodMaxTokens(period: DropPeriod): number {
  return period.milestones.reduce((sum, m) => sum + m.tokens, 0);
}
