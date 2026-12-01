import { useEffect, useRef } from 'react';
import { Bell, BellOff, Check, CheckCircle2, ExternalLink, RotateCcw, Trash2, X } from 'lucide-react';
import { ASSETS, getPeriodMaxTokens } from '../data/campaignData';
import { formatCountdown, formatDateTime, Translations } from '../i18n/translations';
import { DropPeriod, Lang, TimezoneOption } from '../types';
import { getPeriodStatus } from './CalendarView';

interface PeriodModalProps {
  t: Translations;
  lang: Lang;
  timezone: TimezoneOption;
  nowMs: number;
  period: DropPeriod;
  claimedSet: Set<string>;
  isMuted: boolean;
  onToggleMilestone: (milestoneId: string) => void;
  onToggleFullPeriod: (period: DropPeriod) => void;
  onToggleMute: () => void;
  onDelete?: () => void;
  onClose: () => void;
}

export function PeriodModal({
  t,
  lang,
  timezone,
  nowMs,
  period,
  claimedSet,
  isMuted,
  onToggleMilestone,
  onToggleFullPeriod,
  onToggleMute,
  onDelete,
  onClose,
}: PeriodModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const status = getPeriodStatus(period, nowMs);
  const maxTokens = getPeriodMaxTokens(period);
  const earned = period.milestones.reduce((s, m) => s + (claimedSet.has(m.id) ? m.tokens : 0), 0);
  const allClaimed = period.milestones.every((m) => claimedSet.has(m.id));
  const startMs = new Date(period.startIso).getTime();
  const endMs = new Date(period.endIso).getTime();

  const countdown =
    status === 'live'
      ? `${t.hero.endsIn}: ${formatCountdown(endMs - nowMs, lang)}`
      : status === 'upcoming'
      ? `${t.calendar.startsIn}: ${formatCountdown(startMs - nowMs, lang)}`
      : null;

  const statusClass =
    status === 'live'
      ? 'border-amber-300/60 bg-amber-300/15 text-amber-200'
      : status === 'upcoming'
      ? 'border-cyan-300/40 bg-cyan-300/10 text-cyan-200'
      : 'border-white/15 bg-white/5 text-slate-400';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="period-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="fc-dialog relative w-full max-w-lg overflow-hidden rounded-xl border border-amber-300/30 bg-[#12161c]"
      >
        <div className="relative border-b border-white/10 px-5 pb-4 pt-5 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <span className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${statusClass}`}>
                {status === 'live' && <span className="fc-live-dot" aria-hidden="true" />}
                {t.calendar.status[status]}
              </span>
              <h3 id="period-modal-title" className="mt-2.5 font-display text-xl font-semibold uppercase tracking-wide text-white">
                {period.title[lang]}
              </h3>
              <p className="mt-1 font-mono-tabular text-xs text-slate-400">
                {formatDateTime(period.startIso, lang, timezone)} — {formatDateTime(period.endIso, lang, timezone)}
              </p>
              {countdown && <p className="mt-1 font-mono-tabular text-xs text-cyan-300">{countdown}</p>}
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t.calendar.close}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {period.kind !== 'campaign' && (
            <p className="mt-3 text-xs leading-relaxed text-slate-400">{period.description[lang]}</p>
          )}
        </div>

        {/* Drops list */}
        <div className="max-h-[50vh] overflow-y-auto px-5 py-3 sm:px-6">
          <p className="pb-2 text-[11px] text-slate-500">{t.calendar.claimHint}</p>
          <ul className="space-y-2">
            {period.milestones.map((m) => {
              const checked = claimedSet.has(m.id);
              const label =
                m.watchMinutes === 0
                  ? t.calendar.combatMission
                  : (m.isBonus ? t.calendar.bonusDropAfter : t.calendar.dropAfter).replace(
                      '{min}',
                      String(m.watchMinutes)
                    );
              const reward = m.item?.[lang] ?? `${m.tokens} ${t.calendar.tokensUnit}`;
              return (
                <li key={m.id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => onToggleMilestone(m.id)}
                    className={`flex w-full items-center gap-3 rounded-lg border p-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-cyan-300 ${
                      checked
                        ? 'border-emerald-400/40 bg-emerald-400/[0.07]'
                        : m.isBonus
                        ? 'border-amber-300/35 bg-amber-300/[0.05] hover:border-amber-300/60'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                    }`}
                  >
                    <img
                      src={m.icon || ASSETS.festiveToken}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-11 w-11 shrink-0 rounded-md bg-black/30 object-contain p-0.5"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] text-slate-400">{label}:</span>
                      <span
                        className={`block text-sm font-semibold ${checked ? 'text-slate-400 line-through' : 'text-white'}`}
                      >
                        {reward}
                      </span>
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded border transition-colors ${
                        checked
                          ? 'border-emerald-400 bg-emerald-400 text-slate-950'
                          : 'border-slate-500 bg-slate-900/60 text-transparent'
                      }`}
                    >
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
            <span className="uppercase tracking-wider text-slate-400">{t.calendar.campaignTotal}</span>
            <span className="inline-flex items-center gap-1.5 font-mono-tabular text-base font-bold text-amber-300">
              <img src={ASSETS.festiveToken} alt="" referrerPolicy="no-referrer" className="h-5 w-5" />
              <span className={earned > 0 ? 'text-emerald-300' : ''}>{earned}</span>
              <span className="text-slate-500">/</span>
              {maxTokens} {t.calendar.tokensUnit}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 bg-black/20 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleFullPeriod(period)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                allClaimed
                  ? 'border border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]'
                  : 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
              }`}
            >
              {allClaimed ? <RotateCcw className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
              <span>{allClaimed ? t.calendar.unmarkAll : t.calendar.markAllClaimed}</span>
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              title={isMuted ? t.calendar.reminderMuted : t.calendar.reminderOn}
              aria-label={isMuted ? t.calendar.reminderMuted : t.calendar.reminderOn}
              aria-pressed={!isMuted}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                isMuted
                  ? 'border-white/10 text-slate-500 hover:text-slate-300'
                  : 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400/20'
              }`}
            >
              {isMuted ? <BellOff className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />}
            </button>
            {onDelete && (
              <button
                type="button"
                onClick={onDelete}
                title={t.calendar.deleteCustom}
                aria-label={t.calendar.deleteCustom}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-rose-500/25 bg-rose-500/10 text-rose-300 transition-colors hover:bg-rose-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <a
            href={period.streamUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300 whitespace-nowrap"
          >
            <span>{period.kind === 'mission' ? t.hero.officialPage : t.calendar.openStream}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
