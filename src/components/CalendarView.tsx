import { useMemo, useState } from 'react';
import {
  Bell,
  BellOff,
  CalendarPlus,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { getPeriodMaxTokens, TWITCH_WOT_DIRECTORY_URL } from '../data/campaignData';
import { formatCountdown, formatDateTime, Translations } from '../i18n/translations';
import { DropPeriod, Lang, PeriodStatus, TimezoneOption } from '../types';

type CalendarFilter = 'all' | 'live' | 'upcoming' | 'claimed' | 'unclaimed';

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

export function getPeriodStatus(period: DropPeriod, nowMs: number): PeriodStatus {
  const start = new Date(period.startIso).getTime();
  const end = new Date(period.endIso).getTime();
  if (nowMs >= start && nowMs < end) return 'live';
  if (nowMs < start) return 'upcoming';
  return 'ended';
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
  const [filter, setFilter] = useState<CalendarFilter>('all');
  const [showCustomModal, setShowCustomModal] = useState(false);

  // Custom period form state
  const [customTitle, setCustomTitle] = useState('');
  const [customStart, setCustomStart] = useState('2026-12-12T16:00');
  const [customEnd, setCustomEnd] = useState('2026-12-12T22:00');
  const [customTokens, setCustomTokens] = useState(5);
  const [customWatchMinutes, setCustomWatchMinutes] = useState(90);

  const claimedSet = useMemo(() => new Set(claimedMilestoneIds), [claimedMilestoneIds]);
  const mutedSet = useMemo(() => new Set(mutedPeriodIds), [mutedPeriodIds]);

  const filteredPeriods = useMemo(() => {
    return periods.filter((period) => {
      const status = getPeriodStatus(period, nowMs);
      const allClaimed = period.milestones.every((m) => claimedSet.has(m.id));
      if (filter === 'live') return status === 'live';
      if (filter === 'upcoming') return status === 'upcoming';
      if (filter === 'claimed') return allClaimed;
      if (filter === 'unclaimed') return !allClaimed;
      return true;
    });
  }, [periods, nowMs, claimedSet, filter]);

  const groupedByWeek = useMemo(() => {
    const map = new Map<number, DropPeriod[]>();
    filteredPeriods.forEach((p) => {
      const arr = map.get(p.week) || [];
      arr.push(p);
      map.set(p.week, arr);
    });
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [filteredPeriods]);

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
      week: 7,
      kind: 'weekend',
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
        },
      ],
      streamUrl: TWITCH_WOT_DIRECTORY_URL,
      isCustom: true,
    };

    onAddCustomPeriod(newPeriod);
    setCustomTitle('');
    setShowCustomModal(false);
  };

  const filterKeys: CalendarFilter[] = ['all', 'live', 'upcoming', 'claimed', 'unclaimed'];

  return (
    <section className="space-y-6">
      {/* Header Row & Controls */}
      <div className="flex flex-col gap-4 border-b border-sky-200/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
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

      {/* Segmented Filter Control */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-sky-200/10 bg-[#0b1322] p-1">
        {filterKeys.map((key) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#192844] text-cyan-200'
                  : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
              }`}
            >
              {t.calendar.filters[key]}
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {groupedByWeek.length === 0 ? (
        <div className="rounded-xl border border-sky-200/10 bg-[#0e1728] p-10 text-center">
          <p className="text-sm text-slate-400">{t.calendar.emptyFilter}</p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyan-400/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/25"
          >
            {t.calendar.resetFilter}
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedByWeek.map(([weekNum, weekPeriods]) => {
            const weekEarned = weekPeriods.reduce(
              (sum, p) =>
                sum +
                p.milestones.reduce((ms, m) => ms + (claimedSet.has(m.id) ? m.tokens : 0), 0),
              0
            );
            const weekMax = weekPeriods.reduce((sum, p) => sum + getPeriodMaxTokens(p), 0);

            return (
              <div key={weekNum} className="space-y-3.5">
                <div className="flex items-baseline justify-between gap-4 border-b border-sky-200/10 pb-2">
                  <h3 className="font-display text-lg font-medium tracking-wide text-slate-200">
                    {weekNum <= 6
                      ? `${t.calendar.weekLabel} ${weekNum}`
                      : t.calendar.addCustomPeriod}
                  </h3>
                  <div className="font-mono-tabular text-xs text-slate-400">
                    <span className="text-cyan-300 font-semibold">{weekEarned}</span> / {weekMax}{' '}
                    {t.calendar.tokensUnit}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {weekPeriods.map((period) => {
                    const status = getPeriodStatus(period, nowMs);
                    const maxTokens = getPeriodMaxTokens(period);
                    const earnedTokens = period.milestones.reduce(
                      (sum, m) => sum + (claimedSet.has(m.id) ? m.tokens : 0),
                      0
                    );
                    const isFullyClaimed = earnedTokens === maxTokens;
                    const isPartial = earnedTokens > 0 && earnedTokens < maxTokens;
                    const isMuted = mutedSet.has(period.id);

                    const startMs = new Date(period.startIso).getTime();
                    const endMs = new Date(period.endIso).getTime();
                    const countdownText =
                      status === 'live'
                        ? `${t.hero.endsIn}: ${formatCountdown(endMs - nowMs, lang)}`
                        : status === 'upcoming'
                        ? `${t.hero.nextStartsIn}: ${formatCountdown(startMs - nowMs, lang)}`
                        : null;

                    const statusColor =
                      status === 'live'
                        ? 'text-cyan-300'
                        : status === 'upcoming'
                        ? 'text-amber-300'
                        : 'text-slate-500';

                    return (
                      <article
                        key={period.id}
                        className={`flex flex-col justify-between rounded-xl border p-5 transition-colors duration-150 ${
                          status === 'live'
                            ? 'border-cyan-400/45 bg-[#101d34] frost-glow'
                            : isFullyClaimed
                            ? 'border-emerald-400/25 bg-[#0d1927]'
                            : 'border-sky-200/12 bg-[#0e1728] hover:border-sky-200/25'
                        }`}
                      >
                        <div>
                          {/* Quiet Unboxed Metadata Header */}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                              <span className={`font-semibold ${statusColor}`}>
                                {t.calendar.status[status]}
                              </span>
                              <span className="text-slate-600" aria-hidden="true">
                                ·
                              </span>
                              <span className="text-slate-400">{t.calendar.kind[period.kind]}</span>
                              {isFullyClaimed && (
                                <>
                                  <span className="text-slate-600" aria-hidden="true">
                                    ·
                                  </span>
                                  <span className="font-medium text-emerald-400">
                                    {t.calendar.fullyClaimed}
                                  </span>
                                </>
                              )}
                              {isPartial && (
                                <>
                                  <span className="text-slate-600" aria-hidden="true">
                                    ·
                                  </span>
                                  <span className="font-medium text-amber-300">
                                    {t.calendar.partialClaimed}
                                  </span>
                                </>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => onTogglePeriodMute(period.id)}
                                title={isMuted ? t.calendar.reminderMuted : t.calendar.reminderOn}
                                aria-label={isMuted ? t.calendar.reminderMuted : t.calendar.reminderOn}
                                className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                                  isMuted
                                    ? 'border-white/10 bg-transparent text-slate-500 hover:text-slate-300'
                                    : 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400/20'
                                }`}
                              >
                                {isMuted ? <BellOff className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />}
                              </button>
                              {period.isCustom && (
                                <button
                                  type="button"
                                  onClick={() => onDeleteCustomPeriod(period.id)}
                                  title={t.calendar.deleteCustom}
                                  aria-label={t.calendar.deleteCustom}
                                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-rose-500/25 bg-rose-500/10 text-rose-300 transition-colors hover:bg-rose-500/20"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Title & Date Window */}
                          <div className="mt-2.5 flex items-baseline justify-between gap-4">
                            <h4 className="text-base font-semibold text-white">
                              {period.title[lang]}
                            </h4>
                            <span className="font-mono-tabular text-sm font-semibold text-amber-300 whitespace-nowrap shrink-0">
                              {earnedTokens}/{maxTokens} {t.calendar.tokensUnit}
                            </span>
                          </div>

                          <div className="mt-1 font-mono-tabular text-xs text-slate-400">
                            {formatDateTime(period.startIso, lang, timezone)} —{' '}
                            {formatDateTime(period.endIso, lang, timezone)}
                          </div>

                          {countdownText && (
                            <div className="mt-1.5 font-mono-tabular text-xs text-cyan-300/90">
                              {countdownText}
                            </div>
                          )}

                          <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                            {period.description[lang]}
                          </p>

                          {/* Interactive Watch Milestones */}
                          <div className="mt-4 divide-y divide-white/[0.06] border-t border-white/[0.08]">
                            {period.milestones.map((m) => {
                              const checked = claimedSet.has(m.id);
                              return (
                                <button
                                  key={m.id}
                                  type="button"
                                  onClick={() => onToggleMilestone(m.id)}
                                  className="flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:bg-white/[0.02] focus-visible:outline-2 focus-visible:outline-cyan-300"
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    <span
                                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                                        checked
                                          ? 'border-emerald-400 bg-emerald-400/20 text-emerald-300'
                                          : 'border-slate-600 bg-slate-900/60 text-transparent'
                                      }`}
                                    >
                                      <Check className="h-3.5 w-3.5" />
                                    </span>
                                    <div className="min-w-0">
                                      <div
                                        className={`truncate text-xs font-medium ${
                                          checked ? 'text-slate-400 line-through' : 'text-slate-200'
                                        }`}
                                      >
                                        {m.watchMinutes > 0
                                          ? `${m.watchMinutes} ${t.calendar.watchTime}`
                                          : t.calendar.combatMission}
                                      </div>
                                      {m.bonusItem && (
                                        <div className="truncate text-[11px] text-slate-500">
                                          {m.bonusItem[lang]}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                  <span
                                    className={`font-mono-tabular text-xs font-semibold whitespace-nowrap shrink-0 ${
                                      checked ? 'text-emerald-400' : 'text-amber-300'
                                    }`}
                                  >
                                    +{m.tokens} {t.calendar.tokensUnit}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Footer Action Row */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                          <button
                            type="button"
                            onClick={() => onToggleFullPeriod(period)}
                            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                              isFullyClaimed
                                ? 'border border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]'
                                : 'bg-cyan-400/15 text-cyan-200 hover:bg-cyan-400/25'
                            }`}
                          >
                            {isFullyClaimed ? (
                              <>
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>{t.calendar.unmarkAll}</span>
                              </>
                            ) : (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                <span>{t.calendar.markAllClaimed}</span>
                              </>
                            )}
                          </button>

                          <a
                            href={period.streamUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300 whitespace-nowrap shrink-0"
                          >
                            <span>{t.calendar.openStream}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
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
