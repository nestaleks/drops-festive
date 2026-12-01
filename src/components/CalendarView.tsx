import { useMemo, useState } from 'react';
import { CalendarPlus, Check, Download, Swords, X } from 'lucide-react';
import { ASSETS, getPeriodMaxTokens, TWITCH_WOT_DIRECTORY_URL } from '../data/campaignData';
import { formatDateTime, getLocaleCode, Translations } from '../i18n/translations';
import { DropPeriod, Lang, PeriodStatus, TimezoneOption } from '../types';
import { PeriodModal } from './PeriodModal';

interface CalendarViewProps {
  t: Translations;
  lang: Lang;
  timezone: TimezoneOption;
  nowMs: number;
  periods: DropPeriod[];
  claimedMilestoneIds: string[];
  mutedPeriodIds: string[];
  onToggleMilestone: (milestoneId: string) => void;
  onToggleFullPeriod: (period: DropPeriod) => void;
  onTogglePeriodMute: (periodId: string) => void;
  onAddCustomPeriod: (period: DropPeriod) => void;
  onDeleteCustomPeriod: (periodId: string) => void;
  onExportIcs: () => void;
}

const DAY_MS = 86400000;

export function getPeriodStatus(period: DropPeriod, nowMs: number): PeriodStatus {
  const start = new Date(period.startIso).getTime();
  const end = new Date(period.endIso).getTime();
  if (nowMs >= start && nowMs < end) return 'live';
  if (nowMs < start) return 'upcoming';
  return 'ended';
}

/**
 * Converts an instant into "calendar days" in the selected timezone: the integer part is the
 * local date (as UTC-midnight days since epoch), and a mid-day switch is shown as a split day
 * (+0.5) exactly like the official calendar — the split marks a campaign change, not an hour.
 */
function toCalendarPosition(ms: number, timezone: TimezoneOption): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    ...(timezone !== 'local' ? { timeZone: timezone } : {}),
  }).formatToParts(new Date(ms));
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const hour = get('hour') % 24;
  const dayIndex = Date.UTC(get('year'), get('month') - 1, get('day')) / DAY_MS;
  return dayIndex + (hour > 0 || get('minute') > 0 ? 0.5 : 0);
}

function mondayOf(dayIndex: number): number {
  // 1970-01-01 was a Thursday → offset so that Monday = 0.
  const weekday = (Math.floor(dayIndex) + 3) % 7;
  return Math.floor(dayIndex) - weekday;
}

export function CalendarView({
  t,
  lang,
  timezone,
  nowMs,
  periods,
  claimedMilestoneIds,
  mutedPeriodIds,
  onToggleMilestone,
  onToggleFullPeriod,
  onTogglePeriodMute,
  onAddCustomPeriod,
  onDeleteCustomPeriod,
  onExportIcs,
}: CalendarViewProps) {
  const [openPeriodId, setOpenPeriodId] = useState<string | null>(null);
  const [showCustomModal, setShowCustomModal] = useState(false);

  // Custom period form state
  const [customTitle, setCustomTitle] = useState('');
  const [customStart, setCustomStart] = useState('2026-12-12T16:00');
  const [customEnd, setCustomEnd] = useState('2026-12-12T22:00');
  const [customTokens, setCustomTokens] = useState(5);
  const [customWatchMinutes, setCustomWatchMinutes] = useState(90);

  const claimedSet = useMemo(() => new Set(claimedMilestoneIds), [claimedMilestoneIds]);

  const campaigns = useMemo(() => periods.filter((p) => p.kind === 'campaign'), [periods]);
  const missions = useMemo(() => periods.filter((p) => p.kind === 'mission'), [periods]);
  const customPeriods = useMemo(() => periods.filter((p) => p.kind === 'custom'), [periods]);

  const locale = getLocaleCode(lang);
  const shortDate = useMemo(
    () => new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' }),
    [locale]
  );
  const weekdayFmt = useMemo(
    () => new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }),
    [locale]
  );

  const todayIndex = Math.floor(toCalendarPosition(nowMs, timezone));

  const weeks = useMemo(() => {
    const placed = campaigns.map((period, index) => ({
      period,
      index,
      start: toCalendarPosition(new Date(period.startIso).getTime(), timezone),
      end: toCalendarPosition(new Date(period.endIso).getTime(), timezone),
    }));
    if (placed.length === 0) return [];

    const firstWeek = mondayOf(Math.min(...placed.map((p) => p.start)));
    const lastWeek = mondayOf(Math.max(...placed.map((p) => p.end)) - 0.01);
    const result = [];
    for (let weekStart = firstWeek; weekStart <= lastWeek; weekStart += 7) {
      const weekEnd = weekStart + 7;
      const segments = placed
        .filter((p) => p.start < weekEnd && p.end > weekStart)
        .map((p) => ({
          ...p,
          left: Math.max(p.start, weekStart) - weekStart,
          right: Math.min(p.end, weekEnd) - weekStart,
          continuation: p.start < weekStart,
        }));
      // Each campaign's full allowance is attributed to the week it starts (as on the official page).
      const startingHere = placed.filter((p) => Math.floor(p.start) >= weekStart && Math.floor(p.start) < weekEnd);
      const weekMax = startingHere.reduce((sum, p) => sum + getPeriodMaxTokens(p.period), 0);
      const weekEarned = startingHere.reduce(
        (sum, p) => sum + p.period.milestones.reduce((s, m) => s + (claimedSet.has(m.id) ? m.tokens : 0), 0),
        0
      );
      result.push({ weekStart, segments, weekMax, weekEarned });
    }
    return result;
  }, [campaigns, timezone, claimedSet]);

  const openPeriod = periods.find((p) => p.id === openPeriodId) || null;

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customTitle.trim();
    if (!trimmed || !customStart || !customEnd) return;
    const startDate = new Date(customStart);
    const endDate = new Date(customEnd);
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) return;
    if (endDate.getTime() <= startDate.getTime()) return;

    const id = `custom-${Date.now()}`;
    const safeTokens = Math.max(1, Math.min(50, Number(customTokens) || 5));
    const safeWatch = Math.max(0, Math.min(600, Number(customWatchMinutes) || 0));

    const newPeriod: DropPeriod = {
      id,
      kind: 'custom',
      title: { ru: trimmed, uk: trimmed, en: trimmed },
      description: {
        ru: 'Пользовательский период трансляций, добавленный вручную.',
        uk: 'Користувацький період трансляцій, доданий вручну.',
        en: 'Custom broadcast period added manually to your schedule.',
      },
      startIso: startDate.toISOString(),
      endIso: endDate.toISOString(),
      milestones: [
        {
          id: `${id}-m1`,
          watchMinutes: safeWatch,
          tokens: safeTokens,
          icon: ASSETS.festiveToken,
        },
      ],
      streamUrl: TWITCH_WOT_DIRECTORY_URL,
      isCustom: true,
    };

    onAddCustomPeriod(newPeriod);
    setCustomTitle('');
    setShowCustomModal(false);
  };

  const periodProgress = (period: DropPeriod) => {
    const claimedCount = period.milestones.filter((m) => claimedSet.has(m.id)).length;
    return {
      full: claimedCount === period.milestones.length && claimedCount > 0,
      partial: claimedCount > 0 && claimedCount < period.milestones.length,
      earned: period.milestones.reduce((s, m) => s + (claimedSet.has(m.id) ? m.tokens : 0), 0),
    };
  };

  return (
    <section className="space-y-6">
      {/* Header Row & Controls */}
      <div className="flex flex-col gap-4 border-b border-sky-200/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-white sm:text-3xl">
            {t.calendar.sectionTitle}
          </h2>
          <p className="max-w-3xl text-sm text-slate-400">{t.calendar.sectionSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onExportIcs}
            className="inline-flex items-center gap-2 rounded-lg border border-sky-200/15 bg-[#101a2e] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span>{t.calendar.exportIcs}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowCustomModal(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20 whitespace-nowrap shrink-0"
          >
            <CalendarPlus className="h-3.5 w-3.5 shrink-0" />
            <span>{t.calendar.addCustomPeriod}</span>
          </button>
        </div>
      </div>

      {/* Hint + Legend */}
      <div className="flex flex-col gap-3 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>{t.calendar.clickHint}</p>
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-5 rounded-[3px] border border-amber-300 bg-amber-300/15 shadow-[0_0_10px_rgba(252,211,77,0.45)]" />
            {t.calendar.legendLive}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="fc-legend-swatch fc-band--claimed" />
            {t.calendar.legendClaimed}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="fc-legend-swatch fc-band--missed" />
            {t.calendar.legendMissed}
          </span>
        </div>
      </div>

      {/* Week Grid */}
      <div className="fc-board space-y-3 rounded-xl border border-sky-200/10 p-2.5 sm:p-4">
        <div className="grid grid-cols-7 px-0.5 text-center font-display text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i}>{weekdayFmt.format(new Date((4 + i) * DAY_MS))}</span>
          ))}
        </div>

        {weeks.map((week) => (
          <div key={week.weekStart} className="space-y-1.5">
            <div className="fc-week-track relative rounded-lg border border-white/[0.06] bg-black/20">
              {/* Day labels */}
              <div className="grid grid-cols-7">
                {Array.from({ length: 7 }, (_, i) => {
                  const day = week.weekStart + i;
                  const date = new Date(day * DAY_MS);
                  const isToday = day === todayIndex;
                  const showMonth = date.getUTCDate() === 1 || (day === weeks[0].weekStart);
                  return (
                    <div
                      key={day}
                      className={`border-l border-white/[0.04] py-1.5 text-center font-mono-tabular text-[11px] first:border-l-0 sm:text-xs ${
                        isToday ? 'font-bold text-amber-200' : 'text-slate-400'
                      }`}
                    >
                      <span className={isToday ? 'border-b-2 border-amber-300 pb-0.5' : ''}>
                        {showMonth ? shortDate.format(date) : date.getUTCDate()}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Campaign bands */}
              <div className="relative h-14 sm:h-[60px]">
                {week.segments.map((seg) => {
                  const status = getPeriodStatus(seg.period, nowMs);
                  const progress = periodProgress(seg.period);
                  const tokens = getPeriodMaxTokens(seg.period);
                  const width = seg.right - seg.left;
                  // Claimed → gift wrap, ended without claim → ice, otherwise alternating green/gold.
                  const tone = progress.full
                    ? 'fc-band--claimed'
                    : status === 'ended'
                    ? 'fc-band--missed'
                    : seg.index % 2 === 0
                    ? 'fc-band--green'
                    : 'fc-band--gold';
                  const isBonus = seg.period.milestones.some((m) => m.isBonus);
                  return (
                    <button
                      key={seg.period.id}
                      type="button"
                      onClick={() => setOpenPeriodId(seg.period.id)}
                      aria-haspopup="dialog"
                      title={`${seg.period.title[lang]} · ${tokens} ${t.calendar.tokensUnit}`}
                      className={`fc-band ${tone} ${status === 'live' ? 'fc-band--live' : ''} ${
                        isBonus ? 'fc-band--bonus' : ''
                      } absolute inset-y-1 flex flex-col justify-center overflow-hidden rounded-[4px] px-1.5 text-left sm:px-2.5`}
                      style={{
                        left: `calc(${(seg.left / 7) * 100}% + 2px)`,
                        width: `calc(${(width / 7) * 100}% - 4px)`,
                      }}
                    >
                      {seg.continuation ? (
                        <span className="text-center text-sm font-bold text-white/70">›</span>
                      ) : (
                        <>
                          <span className="flex items-center gap-1 whitespace-nowrap">
                            {status === 'live' && <span className="fc-live-dot" aria-hidden="true" />}
                            <span className="font-mono-tabular text-[10px] text-white/60 sm:text-[11px]">
                              #{seg.period.number}
                            </span>
                            <span className="font-display text-xs font-semibold text-white sm:text-sm">
                              {tokens}
                              <span className="hidden sm:inline"> {t.calendar.tokensUnit}</span>
                            </span>
                          </span>
                          <span className="hidden truncate font-mono-tabular text-[10px] text-white/60 md:block">
                            {formatDateTime(seg.period.startIso, lang, timezone).split(',')[0]} –{' '}
                            {formatDateTime(seg.period.endIso, lang, timezone).split(',')[0]}
                          </span>
                        </>
                      )}
                      {(progress.full || progress.partial) && (
                        <span
                          className={`absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full ${
                            progress.full ? 'bg-emerald-400 text-slate-950' : 'border border-emerald-400 bg-slate-950/70 text-emerald-300'
                          }`}
                          aria-label={progress.full ? t.calendar.fullyClaimed : t.calendar.partialClaimed}
                        >
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {week.weekMax > 0 && (
              <div className="flex items-center justify-end gap-2 border-l-2 border-amber-400/70 bg-white/[0.03] px-3 py-1.5 text-[11px] uppercase tracking-wider text-slate-400">
                <span>{t.calendar.weekTotal}:</span>
                <span className="font-mono-tabular text-sm font-bold text-white">
                  <span className={week.weekEarned > 0 ? 'text-emerald-300' : ''}>{week.weekEarned}</span>
                  <span className="text-slate-500"> / </span>
                  {week.weekMax}
                </span>
                <img src={ASSETS.festiveToken} alt="" referrerPolicy="no-referrer" className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}

        <p className="px-1 text-[11px] text-slate-500">{t.calendar.splitDaysHint}</p>
      </div>

      {/* Mission + Custom periods */}
      {[...missions, ...customPeriods].length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[...missions, ...customPeriods].map((period) => {
            const status = getPeriodStatus(period, nowMs);
            const progress = periodProgress(period);
            const tokens = getPeriodMaxTokens(period);
            return (
              <button
                key={period.id}
                type="button"
                onClick={() => setOpenPeriodId(period.id)}
                aria-haspopup="dialog"
                className={`group flex items-center gap-4 rounded-xl border p-4 text-left transition-colors ${
                  status === 'live'
                    ? 'border-amber-300/60 bg-[#1d1a12] gold-glow'
                    : 'border-sky-200/12 bg-[#0e1728] hover:border-cyan-400/35'
                }`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-amber-300/30 bg-amber-300/10 text-amber-200">
                  <Swords className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2 text-xs">
                    <span
                      className={`font-semibold ${
                        status === 'live' ? 'text-amber-300' : status === 'upcoming' ? 'text-cyan-300' : 'text-slate-500'
                      }`}
                    >
                      {t.calendar.status[status]}
                    </span>
                    <span className="text-slate-600">·</span>
                    <span className="text-slate-400">{t.calendar.kind[period.kind]}</span>
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-semibold text-white">{period.title[lang]}</span>
                  <span className="block font-mono-tabular text-xs text-slate-400">
                    {formatDateTime(period.startIso, lang, timezone)} — {formatDateTime(period.endIso, lang, timezone)}
                  </span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1">
                  <span className="font-mono-tabular text-sm font-bold text-amber-300">
                    {progress.earned}/{tokens}
                  </span>
                  {progress.full && (
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400 text-slate-950">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <p className="rounded-lg border border-amber-300/20 bg-amber-300/[0.06] px-4 py-3 text-xs leading-relaxed text-amber-100/90">
        {t.calendar.claimDeadline}
      </p>

      {openPeriod && (
        <PeriodModal
          t={t}
          lang={lang}
          timezone={timezone}
          nowMs={nowMs}
          period={openPeriod}
          claimedSet={claimedSet}
          isMuted={mutedPeriodIds.includes(openPeriod.id)}
          onToggleMilestone={onToggleMilestone}
          onToggleFullPeriod={onToggleFullPeriod}
          onToggleMute={() => onTogglePeriodMute(openPeriod.id)}
          onDelete={
            openPeriod.isCustom
              ? () => {
                  onDeleteCustomPeriod(openPeriod.id);
                  setOpenPeriodId(null);
                }
              : undefined
          }
          onClose={() => setOpenPeriodId(null)}
        />
      )}

      {/* Custom Period Modal */}
      {showCustomModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="custom-period-modal-title"
        >
          <div className="w-full max-w-md rounded-xl border border-cyan-400/25 bg-[#0e1728] p-6">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <h3 id="custom-period-modal-title" className="font-display text-lg font-semibold text-white">
                {t.calendar.customModal.title}
              </h3>
              <button
                type="button"
                onClick={() => setShowCustomModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCustom} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  {t.calendar.customModal.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder={t.calendar.customModal.namePlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-sky-200/15 bg-[#08101e] px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    {t.calendar.customModal.startLabel}
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={customStart}
                    onChange={(e) => setCustomStart(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-sky-200/15 bg-[#08101e] px-3 py-2 font-mono-tabular text-xs text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    {t.calendar.customModal.endLabel}
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={customEnd}
                    onChange={(e) => setCustomEnd(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-sky-200/15 bg-[#08101e] px-3 py-2 font-mono-tabular text-xs text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    {t.calendar.customModal.tokensLabel}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={customTokens}
                    onChange={(e) => setCustomTokens(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-sky-200/15 bg-[#08101e] px-3.5 py-2 font-mono-tabular text-sm text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    {t.calendar.customModal.watchLabel}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={600}
                    value={customWatchMinutes}
                    onChange={(e) => setCustomWatchMinutes(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-sky-200/15 bg-[#08101e] px-3.5 py-2 font-mono-tabular text-sm text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/5"
                >
                  {t.calendar.customModal.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-300"
                >
                  {t.calendar.customModal.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
