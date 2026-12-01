import { ExternalLink, Tv, Snowflake, Clock } from 'lucide-react';
import { ASSETS, EVENT_STORE_CLOSE_ISO, OFFICIAL_NEWS_URL, TWITCH_WOT_DIRECTORY_URL } from '../data/campaignData';
import { formatCountdown, formatDateTime, Translations } from '../i18n/translations';
import { DropPeriod, Lang, TimezoneOption } from '../types';

interface HeroBannerProps {
  t: Translations;
  lang: Lang;
  timezone: TimezoneOption;
  nowMs: number;
  activePeriod: DropPeriod | null;
  nextPeriod: DropPeriod | null;
  totalEarnedTokens: number;
  maxCampaignTokens: number;
  spentTokens: number;
  availableTokens: number;
  remainingEarnableTokens: number;
  completedPeriodsCount: number;
  totalPeriodsCount: number;
  wishlistTotalCost: number;
  onJumpToCalendar: () => void;
  onJumpToRewards: () => void;
}

export function HeroBanner({
  t,
  lang,
  timezone,
  nowMs,
  activePeriod,
  nextPeriod,
  totalEarnedTokens,
  maxCampaignTokens,
  spentTokens,
  availableTokens,
  remainingEarnableTokens,
  completedPeriodsCount,
  totalPeriodsCount,
  wishlistTotalCost,
  onJumpToCalendar,
  onJumpToRewards,
}: HeroBannerProps) {
  const storeCloseMs = new Date(EVENT_STORE_CLOSE_ISO).getTime();
  const storeRemainingMs = Math.max(0, storeCloseMs - nowMs);
  const progressPct = maxCampaignTokens > 0 ? Math.min(100, Math.round((totalEarnedTokens / maxCampaignTokens) * 100)) : 0;
  const wishlistPct =
    wishlistTotalCost > 0 ? Math.min(100, Math.round((availableTokens / wishlistTotalCost) * 100)) : 0;

  let timerLabel = t.hero.campaignFinished;
  let timerValue = '';
  let timerSubtext = '';

  if (activePeriod) {
    const endMs = new Date(activePeriod.endIso).getTime();
    timerLabel = t.hero.endsIn;
    timerValue = formatCountdown(endMs - nowMs, lang);
    timerSubtext = activePeriod.title[lang];
  } else if (nextPeriod) {
    const startMs = new Date(nextPeriod.startIso).getTime();
    timerLabel = t.hero.nextStartsIn;
    timerValue = formatCountdown(startMs - nowMs, lang);
    timerSubtext = `${nextPeriod.title[lang]} · ${formatDateTime(nextPeriod.startIso, lang, timezone)}`;
  }

  return (
    <section className="space-y-6">
      {/* Main Hero Frame */}
      <div className="relative overflow-hidden rounded-xl border border-sky-300/15 bg-[#0d1626]">
        {/* Background Artwork + Measured Contrast Scrim */}
        <div className="absolute inset-0">
          <img
            src={ASSETS.heroTank}
            alt={t.hero.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070d18]/95 via-[#091221]/82 to-[#091221]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070d18] via-transparent to-[#070d18]/45" />
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-end lg:p-10">
          {/* Left Narrative Column */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-cyan-300">
              <Snowflake className="h-3.5 w-3.5 shrink-0" />
              <span>{t.hero.eventLabel}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[46px] lg:leading-[1.08]">
                {t.hero.title}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {t.hero.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
              <span>{t.hero.storeWindowLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-amber-300/90">{t.hero.inGamePath}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={TWITCH_WOT_DIRECTORY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 whitespace-nowrap shrink-0"
              >
                <Tv className="h-4 w-4 shrink-0" />
                <span>{t.hero.watchTwitch}</span>
              </a>
              <a
                href={OFFICIAL_NEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-sky-200/20 bg-[#0c1628]/80 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-cyan-300/45 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 whitespace-nowrap shrink-0"
              >
                <span>{t.hero.officialPage}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Live Countdown Module */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-cyan-300/20 bg-[#08101e]/85 p-5 backdrop-blur-md frost-glow">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
                <span className="font-medium text-cyan-300">
                  {activePeriod ? t.hero.activeNow : timerLabel}
                </span>
                <span className="font-mono-tabular text-slate-400">
                  {t.hero.storeClosesIn}: {formatCountdown(storeRemainingMs, lang).split(' ')[0]}
                </span>
              </div>

              {timerValue ? (
                <div className="mt-3">
                  <div className="text-xs text-slate-400">{timerLabel}</div>
                  <div className="mt-1 font-mono-tabular text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {timerValue}
                  </div>
                  <div className="mt-2 truncate text-xs text-slate-300" title={timerSubtext}>
                    {timerSubtext}
                  </div>
                </div>
              ) : (
                <div className="mt-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-amber-300">
                    <Clock className="h-4 w-4 shrink-0" />
                    <span>{t.hero.campaignFinished}</span>
                  </div>
                  <div className="mt-2 font-mono-tabular text-2xl font-bold text-white">
                    {formatCountdown(storeRemainingMs, lang)}
                  </div>
                </div>
              )}

              {/* Overall Campaign Progress Bar */}
              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="text-slate-400">{t.hero.collectedTokens}</span>
                  <span className="font-mono-tabular font-semibold text-white">
                    {totalEarnedTokens} <span className="text-slate-400">{t.hero.ofMax} {maxCampaignTokens}</span>{' '}
                    <span className="text-cyan-300">({progressPct}%)</span>
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-amber-300 transition-transform duration-300 origin-left"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={onJumpToCalendar}
          className="group rounded-xl border border-sky-200/12 bg-[#0e1728] p-5 text-left transition-colors duration-150 hover:border-cyan-400/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          <div className="text-xs font-medium text-slate-400">{t.hero.collectedTokens}</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono-tabular text-3xl font-bold text-white">{totalEarnedTokens}</span>
            <span className="font-mono-tabular text-sm text-slate-400">/ {maxCampaignTokens}</span>
          </div>
          <div className="mt-2 text-xs text-cyan-300/90">
            {t.hero.remainingPossible}: <span className="font-mono-tabular font-semibold">+{remainingEarnableTokens}</span>
          </div>
        </button>

        <button
          type="button"
          onClick={onJumpToRewards}
          className="group rounded-xl border border-sky-200/12 bg-[#0e1728] p-5 text-left transition-colors duration-150 hover:border-amber-400/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
        >
          <div className="text-xs font-medium text-slate-400">{t.hero.availableBalance}</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono-tabular text-3xl font-bold text-amber-300">{availableTokens}</span>
            <span className="text-xs text-slate-400">{t.calendar.tokensUnit}</span>
          </div>
          <div className="mt-2 text-xs text-slate-400">
            {t.hero.spentTokens}: <span className="font-mono-tabular text-slate-200">{spentTokens}</span>
          </div>
        </button>

        <button
          type="button"
          onClick={onJumpToCalendar}
          className="group rounded-xl border border-sky-200/12 bg-[#0e1728] p-5 text-left transition-colors duration-150 hover:border-cyan-400/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          <div className="text-xs font-medium text-slate-400">{t.hero.periodsCompleted}</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono-tabular text-3xl font-bold text-white">{completedPeriodsCount}</span>
            <span className="font-mono-tabular text-sm text-slate-400">/ {totalPeriodsCount}</span>
          </div>
          <div className="mt-2 text-xs text-slate-400">
            {activePeriod ? `${t.hero.activeNow}: ${activePeriod.title[lang]}` : t.hero.storeWindowLabel}
          </div>
        </button>

        <button
          type="button"
          onClick={onJumpToRewards}
          className="group rounded-xl border border-sky-200/12 bg-[#0e1728] p-5 text-left transition-colors duration-150 hover:border-cyan-400/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          <div className="text-xs font-medium text-slate-400">{t.hero.wishlistProgress}</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono-tabular text-3xl font-bold text-white">
              {wishlistTotalCost > 0 ? `${wishlistPct}%` : '—'}
            </span>
            {wishlistTotalCost > 0 && (
              <span className="font-mono-tabular text-sm text-slate-400">
                ({availableTokens}/{wishlistTotalCost})
              </span>
            )}
          </div>
          <div className="mt-2 text-xs text-slate-400">
            {wishlistTotalCost > 0
              ? availableTokens >= wishlistTotalCost
                ? t.rewards.summary.enoughTokens
                : `${t.rewards.summary.tokensShortfall}: ${wishlistTotalCost - availableTokens}`
              : t.rewards.emptyWishlist}
          </div>
        </button>
      </div>
    </section>
  );
}
