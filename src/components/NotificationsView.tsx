import { useMemo } from 'react';
import {
  Bell,
  BellOff,
  BellRing,
  CheckCheck,
  Send,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getPeriodMaxTokens } from '../data/campaignData';
import { formatDateTime, Translations } from '../i18n/translations';
import { BrowserPushPermission } from '../services/pushService';
import {
  DropPeriod,
  Lang,
  NotificationLeadMinutes,
  NotificationSettings,
  PushLogEntry,
  TimezoneOption,
} from '../types';

interface NotificationsViewProps {
  t: Translations;
  lang: Lang;
  timezone: TimezoneOption;
  nowMs: number;
  periods: DropPeriod[];
  permission: BrowserPushPermission;
  settings: NotificationSettings;
  pushLog: PushLogEntry[];
  onRequestPermission: () => void;
  onSendTestPush: () => void;
  onToggleLeadMinutes: (minutes: NotificationLeadMinutes) => void;
  onToggleSound: () => void;
  onToggleStoreCloseReminder: () => void;
  onEnableAllPeriods: () => void;
  onMuteAllPeriods: () => void;
  onTogglePeriodMute: (periodId: string) => void;
  onMarkAllRead: () => void;
  onClearHistory: () => void;
}

const LEAD_OPTIONS: { minutes: NotificationLeadMinutes; key: keyof Translations['notifications']['leadOptions'] }[] = [
  { minutes: 0, key: 'atStart' },
  { minutes: 15, key: 'min15' },
  { minutes: 60, key: 'hour1' },
  { minutes: 1440, key: 'day1' },
];

export function NotificationsView({
  t,
  lang,
  timezone,
  nowMs,
  periods,
  permission,
  settings,
  pushLog,
  onRequestPermission,
  onSendTestPush,
  onToggleLeadMinutes,
  onToggleSound,
  onToggleStoreCloseReminder,
  onEnableAllPeriods,
  onMuteAllPeriods,
  onTogglePeriodMute,
  onMarkAllRead,
  onClearHistory,
}: NotificationsViewProps) {
  const mutedSet = useMemo(() => new Set(settings.mutedPeriodIds), [settings.mutedPeriodIds]);

  const upcomingPeriods = useMemo(() => {
    return periods
      .filter((p) => new Date(p.startIso).getTime() > nowMs)
      .sort((a, b) => new Date(a.startIso).getTime() - new Date(b.startIso).getTime());
  }, [periods, nowMs]);

  const statusText =
    permission === 'granted'
      ? t.notifications.statusGranted
      : permission === 'denied'
      ? t.notifications.statusDenied
      : permission === 'default'
      ? t.notifications.statusDefault
      : t.notifications.statusUnsupported;

  const statusColor =
    permission === 'granted'
      ? 'text-emerald-400'
      : permission === 'denied'
      ? 'text-rose-400'
      : 'text-amber-300';

  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="space-y-1.5 border-b border-sky-200/10 pb-5">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {t.notifications.sectionTitle}
        </h2>
        <p className="max-w-3xl text-sm text-slate-400">{t.notifications.sectionSubtitle}</p>
      </div>

      {/* Top Two-Column Configuration */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Browser Push & Test Panel */}
        <div className="space-y-5 rounded-xl border border-sky-200/12 bg-[#0e1728] p-6 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-white">
                {t.notifications.permissionTitle}
              </h3>
              <p className="max-w-xl text-xs leading-relaxed text-slate-400">
                {t.notifications.permissionDesc}
              </p>
            </div>
            <span className={`text-xs font-semibold whitespace-nowrap ${statusColor}`}>
              {statusText}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {permission !== 'granted' && permission !== 'unsupported' && (
              <button
                type="button"
                onClick={onRequestPermission}
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-300 whitespace-nowrap shrink-0"
              >
                <BellRing className="h-4 w-4 shrink-0" />
                <span>{t.notifications.enablePushBtn}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onSendTestPush}
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20 whitespace-nowrap shrink-0"
            >
              <Send className="h-3.5 w-3.5 shrink-0" />
              <span>{t.notifications.testPushBtn}</span>
            </button>
          </div>

          <p className="border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-slate-400">
            {t.notifications.iframeHint}
          </p>

          {/* Sound & Store Closing Toggles */}
          <div className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
            <div className="flex items-center justify-between gap-4 py-4">
              <div className="space-y-0.5">
                <div className="text-sm font-medium text-white">{t.notifications.soundLabel}</div>
                <div className="text-xs text-slate-400">{t.notifications.soundDesc}</div>
              </div>
              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={settings.soundEnabled}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  settings.soundEnabled
                    ? 'border-cyan-400/40 bg-cyan-400/15 text-cyan-200'
                    : 'border-white/15 bg-white/[0.03] text-slate-400 hover:text-slate-200'
                }`}
              >
                {settings.soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
                <span>{settings.soundEnabled ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 pt-4">
              <div className="space-y-0.5">
                <div className="text-sm font-medium text-white">
                  {t.notifications.storeCloseLabel}
                </div>
                <div className="text-xs text-slate-400">{t.notifications.storeCloseDesc}</div>
              </div>
              <button
                type="button"
                onClick={onToggleStoreCloseReminder}
                aria-pressed={settings.storeCloseReminder}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  settings.storeCloseReminder
                    ? 'border-amber-400/40 bg-amber-400/15 text-amber-200'
                    : 'border-white/15 bg-white/[0.03] text-slate-400 hover:text-slate-200'
                }`}
              >
                <Bell className="h-3.5 w-3.5" />
                <span>{settings.storeCloseReminder ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Lead Time Selection */}
        <div className="space-y-4 rounded-xl border border-sky-200/12 bg-[#0e1728] p-6 lg:col-span-5">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-white">{t.notifications.leadTimeTitle}</h3>
            <p className="text-xs leading-relaxed text-slate-400">{t.notifications.leadTimeDesc}</p>
          </div>

          <div className="space-y-2.5 pt-1">
            {LEAD_OPTIONS.map((opt) => {
              const active = settings.leadMinutes.includes(opt.minutes);
              return (
                <button
                  key={opt.minutes}
                  type="button"
                  onClick={() => onToggleLeadMinutes(opt.minutes)}
                  aria-pressed={active}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                    active
                      ? 'border-cyan-400/45 bg-cyan-400/10 text-white'
                      : 'border-white/10 bg-[#0a1220] text-slate-400 hover:border-white/20 hover:text-slate-200'
                  }`}
                >
                  <span className="font-medium">{t.notifications.leadOptions[opt.key]}</span>
                  <span
                    className={`font-mono-tabular text-xs font-semibold ${
                      active ? 'text-cyan-300' : 'text-slate-500'
                    }`}
                  >
                    {active ? 'ON' : 'OFF'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scheduled Upcoming Queue + History Log */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Scheduled Queue */}
        <div className="space-y-4 rounded-xl border border-sky-200/12 bg-[#0e1728] p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <h3 className="text-base font-semibold text-white">
              {t.notifications.upcomingQueueTitle}
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onEnableAllPeriods}
                className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200 hover:bg-cyan-400/20 whitespace-nowrap"
              >
                {t.notifications.enableAllBtn}
              </button>
              <button
                type="button"
                onClick={onMuteAllPeriods}
                className="rounded-lg border border-white/15 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/[0.08] whitespace-nowrap"
              >
                {t.notifications.muteAllBtn}
              </button>
            </div>
          </div>

          {upcomingPeriods.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-400">{t.notifications.noUpcoming}</p>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {upcomingPeriods.map((period) => {
                const muted = mutedSet.has(period.id);
                const tokens = getPeriodMaxTokens(period);
                return (
                  <div
                    key={period.id}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-white">
                        {period.title[lang]}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-400">
                        <span className="font-mono-tabular">
                          {formatDateTime(period.startIso, lang, timezone)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular text-amber-300">
                          +{tokens} {t.calendar.tokensUnit}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onTogglePeriodMute(period.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        muted
                          ? 'border-white/10 bg-transparent text-slate-500 hover:text-slate-300'
                          : 'border-cyan-400/30 bg-cyan-400/10 text-cyan-200 hover:bg-cyan-400/20'
                      }`}
                    >
                      {muted ? <BellOff className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />}
                      <span>{muted ? t.calendar.reminderMuted : t.calendar.reminderOn}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Notification History Log */}
        <div className="space-y-4 rounded-xl border border-sky-200/12 bg-[#0e1728] p-6 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
            <h3 className="text-base font-semibold text-white">{t.notifications.historyTitle}</h3>
            {pushLog.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200 whitespace-nowrap"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  <span>{t.notifications.markAllRead}</span>
                </button>
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-rose-300 whitespace-nowrap"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{t.notifications.clearHistory}</span>
                </button>
              </div>
            )}
          </div>

          {pushLog.length === 0 ? (
            <p className="py-8 text-center text-xs leading-relaxed text-slate-400">
              {t.notifications.noHistory}
            </p>
          ) : (
            <div className="max-h-[420px] divide-y divide-white/[0.06] overflow-y-auto pr-1">
              {pushLog.map((entry) => (
                <div key={entry.id} className="space-y-1 py-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                    <span className={entry.channel === 'push' ? 'text-cyan-300' : 'text-amber-300'}>
                      {entry.channel === 'push'
                        ? t.notifications.channelPush
                        : t.notifications.channelInApp}
                    </span>
                    <span className="font-mono-tabular">
                      {formatDateTime(entry.timestampIso, lang, timezone)}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-white">{entry.title}</div>
                  <p className="text-xs leading-relaxed text-slate-400">{entry.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
