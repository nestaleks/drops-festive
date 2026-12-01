import { useCallback, useEffect, useMemo, useState } from 'react';
import { ExternalLink, User } from 'lucide-react';
import { CalendarView, getPeriodStatus } from './components/CalendarView';
import { HeroBanner } from './components/HeroBanner';
import { NotificationsView } from './components/NotificationsView';
import { ProfileView } from './components/ProfileView';
import { PushToastStack, ToastItem } from './components/PushToastStack';
import { RewardsView } from './components/RewardsView';
import { WinterCanvas } from './components/WinterCanvas';
import {
  DEFAULT_PERIODS,
  EVENT_STORE_CLOSE_ISO,
  getPeriodMaxTokens,
  isRewardLimitReached,
  OFFICIAL_NEWS_URL,
  STORE_REWARDS,
} from './data/campaignData';
import { TRANSLATIONS } from './i18n/translations';
import {
  BrowserPushPermission,
  dispatchSystemPush,
  downloadCalendarIcs,
  getBrowserPushPermission,
  playFrostChime,
  registerPushServiceWorker,
  requestBrowserPushPermission,
} from './services/pushService';
import {
  DropPeriod,
  NavTab,
  NotificationLeadMinutes,
  PersistedTrackerState,
  PushLogEntry,
  UserProfile,
} from './types';

// v2: schedule and rewards were replaced with the official data, so v1 progress
// (fictional milestone/reward ids) is discarded; only settings are carried over.
const STORAGE_KEY = 'wot_festive_token_store_winter_2026_v2';
const LEGACY_STORAGE_KEY = 'wot_festive_token_store_winter_2026_v1';

const DEFAULT_STATE: PersistedTrackerState = {
  claimedMilestoneIds: [],
  redeemedRewards: {},
  wishlistRewardIds: [],
  customPeriods: [],
  notifications: {
    enabled: true,
    leadMinutes: [0, 15, 60],
    soundEnabled: true,
    storeCloseReminder: true,
    mutedPeriodIds: [],
  },
  pushLog: [],
  firedTriggerKeys: [],
  profile: {
    nickname: '',
    server: 'EU',
    twitchLinked: true,
    lang: 'ru',
    timezone: 'local',
    snowIntensity: 'gentle',
  },
};

function loadInitialState(): PersistedTrackerState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!legacyRaw) return DEFAULT_STATE;
      const legacy = JSON.parse(legacyRaw) as Partial<PersistedTrackerState>;
      return {
        ...DEFAULT_STATE,
        notifications: {
          ...DEFAULT_STATE.notifications,
          ...(legacy.notifications || {}),
          mutedPeriodIds: [],
        },
        profile: { ...DEFAULT_STATE.profile, ...(legacy.profile || {}) },
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedTrackerState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      notifications: {
        ...DEFAULT_STATE.notifications,
        ...(parsed.notifications || {}),
      },
      profile: {
        ...DEFAULT_STATE.profile,
        ...(parsed.profile || {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<PersistedTrackerState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<NavTab>('calendar');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [permission, setPermission] = useState<BrowserPushPermission>(() =>
    getBrowserPushPermission()
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const lang = state.profile.lang;
  const t = TRANSLATIONS[lang];

  // Keep <html lang="..."> synced with selected language
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Persist state to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  // Register Service Worker on mount
  useEffect(() => {
    registerPushServiceWorker().catch(() => {});
    setPermission(getBrowserPushPermission());
  }, []);

  // Live 1-second timer for accurate countdowns
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const allPeriods = useMemo(() => {
    return [...DEFAULT_PERIODS, ...state.customPeriods].sort(
      (a, b) => new Date(a.startIso).getTime() - new Date(b.startIso).getTime()
    );
  }, [state.customPeriods]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const triggerAlert = useCallback(
    async (title: string, body: string, tag: string, periodId?: string) => {
      const channel = await dispatchSystemPush(title, body, tag);

      if (state.notifications.soundEnabled) {
        playFrostChime();
      }

      const toastId = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [{ id: toastId, title, body }, ...prev].slice(0, 3));
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== toastId));
      }, 6500);

      const entry: PushLogEntry = {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestampIso: new Date().toISOString(),
        title,
        body,
        periodId,
        channel,
        read: false,
      };

      setState((prev) => ({
        ...prev,
        pushLog: [entry, ...prev.pushLog].slice(0, 40),
      }));
    },
    [state.notifications.soundEnabled]
  );

  // Automated Push Reminder Scheduler (checks every 15s for period transitions & lead reminders)
  useEffect(() => {
    const checkReminders = () => {
      const current = Date.now();
      const muted = new Set(state.notifications.mutedPeriodIds);
      const fired = new Set(state.firedTriggerKeys);
      const newlyFiredKeys: string[] = [];

      allPeriods.forEach((period) => {
        if (muted.has(period.id)) return;
        const startMs = new Date(period.startIso).getTime();
        const endMs = new Date(period.endIso).getTime();
        const tokens = getPeriodMaxTokens(period);

        state.notifications.leadMinutes.forEach((leadMin) => {
          const triggerAt = startMs - leadMin * 60 * 1000;
          const key = `${period.id}::lead-${leadMin}`;
          if (fired.has(key)) return;

          // Start alerts fire whenever the app is open during the period; lead-time alerts
          // only within a 5-minute window after their trigger moment.
          const diff = current - triggerAt;
          const due =
            leadMin === 0
              ? diff >= 0 && current < endMs
              : diff >= 0 && diff <= 5 * 60 * 1000 && current < startMs;
          if (due) {
            newlyFiredKeys.push(key);
            const title =
              leadMin === 0
                ? `${t.notifications.periodStartTitle} (${period.title[lang]})`
                : `${t.notifications.periodSoonTitle}: ${period.title[lang]}`;
            const leadLabel =
              leadMin === 1440 ? '24h' : leadMin === 60 ? '1h' : `${leadMin}m`;
            const body =
              leadMin === 0
                ? t.notifications.periodStartBody.replace('{tokens}', String(tokens))
                : t.notifications.periodSoonBody
                    .replace('{lead}', leadLabel)
                    .replace('{tokens}', String(tokens));

            triggerAlert(title, body, key, period.id);
          }
        });
      });

      // Store closing 48h warning
      if (state.notifications.storeCloseReminder) {
        const closeMs = new Date(EVENT_STORE_CLOSE_ISO).getTime();
        const warnAt = closeMs - 48 * 60 * 60 * 1000;
        const closeKey = 'store-closing-48h';
        if (!fired.has(closeKey) && current >= warnAt && current < closeMs) {
          newlyFiredKeys.push(closeKey);
          triggerAlert(
            t.notifications.storeCloseLabel,
            t.notifications.storeCloseDesc,
            closeKey
          );
        }
      }

      if (newlyFiredKeys.length > 0) {
        setState((prev) => ({
          ...prev,
          firedTriggerKeys: Array.from(new Set([...prev.firedTriggerKeys, ...newlyFiredKeys])),
        }));
      }
    };

    checkReminders();
    const interval = window.setInterval(checkReminders, 15000);
    return () => window.clearInterval(interval);
  }, [
    allPeriods,
    lang,
    state.firedTriggerKeys,
    state.notifications.leadMinutes,
    state.notifications.mutedPeriodIds,
    state.notifications.storeCloseReminder,
    t.notifications,
    triggerAlert,
  ]);

  // Derived campaign metrics
  const claimedSet = useMemo(
    () => new Set(state.claimedMilestoneIds),
    [state.claimedMilestoneIds]
  );

  const metrics = useMemo(() => {
    let totalEarned = 0;
    let maxCampaign = 0;
    let remainingEarnable = 0;
    let completedPeriods = 0;
    let activePeriod: DropPeriod | null = null;
    let nextPeriod: DropPeriod | null = null;

    allPeriods.forEach((period) => {
      const status = getPeriodStatus(period, nowMs);
      // Drops campaigns take precedence over the overlapping mission for the hero countdown.
      const isCampaign = period.kind === 'campaign';
      if (status === 'live' && (!activePeriod || (isCampaign && activePeriod.kind !== 'campaign'))) {
        activePeriod = period;
      }
      if (status === 'upcoming' && !nextPeriod) nextPeriod = period;

      const periodMax = getPeriodMaxTokens(period);
      maxCampaign += periodMax;

      let periodEarned = 0;
      period.milestones.forEach((m) => {
        if (claimedSet.has(m.id)) {
          periodEarned += m.tokens;
        } else if (status !== 'ended') {
          remainingEarnable += m.tokens;
        }
      });

      totalEarned += periodEarned;
      if (periodEarned === periodMax && periodMax > 0) {
        completedPeriods += 1;
      }
    });

    const spentTokens = STORE_REWARDS.reduce(
      (sum, reward) => sum + (state.redeemedRewards[reward.id] || 0) * reward.cost,
      0
    );

    const availableTokens = Math.max(0, totalEarned - spentTokens);

    const wishlistSet = new Set(state.wishlistRewardIds);
    const wishlistTotalCost = STORE_REWARDS.reduce((sum, reward) => {
      if (!wishlistSet.has(reward.id)) return sum;
      const bought = state.redeemedRewards[reward.id] || 0;
      return isRewardLimitReached(reward, bought) ? sum : sum + reward.cost;
    }, 0);

    return {
      totalEarned,
      maxCampaign,
      spentTokens,
      availableTokens,
      remainingEarnable,
      completedPeriods,
      activePeriod,
      nextPeriod,
      wishlistTotalCost,
    };
  }, [allPeriods, claimedSet, nowMs, state.redeemedRewards, state.wishlistRewardIds]);

  const unreadAlertsCount = useMemo(
    () => state.pushLog.filter((item) => !item.read).length,
    [state.pushLog]
  );

  // Event Handlers
  const handleToggleMilestone = (milestoneId: string) => {
    setState((prev) => {
      const exists = prev.claimedMilestoneIds.includes(milestoneId);
      return {
        ...prev,
        claimedMilestoneIds: exists
          ? prev.claimedMilestoneIds.filter((id) => id !== milestoneId)
          : [...prev.claimedMilestoneIds, milestoneId],
      };
    });
  };

  const handleToggleFullPeriod = (period: DropPeriod) => {
    setState((prev) => {
      const current = new Set(prev.claimedMilestoneIds);
      const allClaimed = period.milestones.every((m) => current.has(m.id));
      if (allClaimed) {
        period.milestones.forEach((m) => current.delete(m.id));
      } else {
        period.milestones.forEach((m) => current.add(m.id));
      }
      return { ...prev, claimedMilestoneIds: Array.from(current) };
    });
  };

  const handleTogglePeriodMute = (periodId: string) => {
    setState((prev) => {
      const exists = prev.notifications.mutedPeriodIds.includes(periodId);
      return {
        ...prev,
        notifications: {
          ...prev.notifications,
          mutedPeriodIds: exists
            ? prev.notifications.mutedPeriodIds.filter((id) => id !== periodId)
            : [...prev.notifications.mutedPeriodIds, periodId],
        },
      };
    });
  };

  const handleAddCustomPeriod = (period: DropPeriod) => {
    setState((prev) => ({
      ...prev,
      customPeriods: [...prev.customPeriods, period],
    }));
  };

  const handleDeleteCustomPeriod = (periodId: string) => {
    setState((prev) => ({
      ...prev,
      customPeriods: prev.customPeriods.filter((p) => p.id !== periodId),
    }));
  };

  const handleToggleWishlist = (rewardId: string) => {
    setState((prev) => {
      const exists = prev.wishlistRewardIds.includes(rewardId);
      return {
        ...prev,
        wishlistRewardIds: exists
          ? prev.wishlistRewardIds.filter((id) => id !== rewardId)
          : [...prev.wishlistRewardIds, rewardId],
      };
    });
  };

  const handleRedeemReward = (rewardId: string) => {
    const reward = STORE_REWARDS.find((r) => r.id === rewardId);
    if (!reward) return;
    setState((prev) => {
      const currentCount = prev.redeemedRewards[rewardId] || 0;
      if (isRewardLimitReached(reward, currentCount)) return prev;
      return {
        ...prev,
        redeemedRewards: {
          ...prev.redeemedRewards,
          [rewardId]: currentCount + 1,
        },
      };
    });
  };

  const handleUndoRedeemReward = (rewardId: string) => {
    setState((prev) => {
      const currentCount = prev.redeemedRewards[rewardId] || 0;
      if (currentCount <= 0) return prev;
      const next = { ...prev.redeemedRewards };
      if (currentCount === 1) {
        delete next[rewardId];
      } else {
        next[rewardId] = currentCount - 1;
      }
      return { ...prev, redeemedRewards: next };
    });
  };

  const handleRequestPermission = async () => {
    const nextPerm = await requestBrowserPushPermission();
    setPermission(nextPerm);
    if (nextPerm === 'granted') {
      await triggerAlert(
        t.notifications.testAlertTitle,
        t.notifications.testAlertBody,
        'permission-granted'
      );
    }
  };

  const handleSendTestPush = async () => {
    await triggerAlert(
      t.notifications.testAlertTitle,
      t.notifications.testAlertBody,
      `test-${Date.now()}`
    );
  };

  const handleToggleLeadMinutes = (minutes: NotificationLeadMinutes) => {
    setState((prev) => {
      const list = prev.notifications.leadMinutes;
      const exists = list.includes(minutes);
      const next = exists ? list.filter((m) => m !== minutes) : [...list, minutes];
      return {
        ...prev,
        notifications: { ...prev.notifications, leadMinutes: next },
      };
    });
  };

  const handleUpdateProfile = (patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'festive-token-store-2026-backup.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<PersistedTrackerState>;
      if (!parsed || typeof parsed !== 'object') return false;
      setState((prev) => ({
        ...prev,
        ...parsed,
        notifications: {
          ...prev.notifications,
          ...(parsed.notifications || {}),
        },
        profile: {
          ...prev.profile,
          ...(parsed.profile || {}),
        },
      }));
      return true;
    } catch {
      return false;
    }
  };

  const handleResetProgress = () => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      profile: prev.profile,
      notifications: {
        ...DEFAULT_STATE.notifications,
        soundEnabled: prev.notifications.soundEnabled,
      },
    }));
  };

  const navItems: { id: NavTab; label: string }[] = [
    { id: 'calendar', label: t.nav.calendar },
    { id: 'rewards', label: t.nav.rewards },
    {
      id: 'notifications',
      label:
        unreadAlertsCount > 0
          ? `${t.nav.notifications} (${unreadAlertsCount})`
          : t.nav.notifications,
    },
    { id: 'profile', label: t.nav.profile },
  ];

  const langBadge = lang === 'uk' ? 'UA' : lang === 'ru' ? 'RU' : 'EN';

  return (
    <div className="relative min-h-screen bg-[#080d17] text-[#e8f0fb]">
      <WinterCanvas intensity={state.profile.snowIntensity} />

      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-sky-200/12 bg-[#080d17]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('calendar')}
            className="font-display text-lg font-semibold tracking-wide text-white transition-colors hover:text-cyan-300 whitespace-nowrap shrink-0"
          >
            {t.brand}
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-cyan-300' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-cyan-400" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (Quick Profile & Language Switch) */}
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20 whitespace-nowrap shrink-0"
          >
            <User className="h-3.5 w-3.5 shrink-0" />
            <span className="max-w-[110px] truncate">
              {state.profile.nickname || t.nav.profile}
            </span>
            <span className="font-mono-tabular text-amber-300">{langBadge}</span>
          </button>
        </div>

        {/* Mobile Compact Nav Row */}
        <nav
          aria-label="Mobile Navigation"
          className="flex items-center justify-around border-t border-white/[0.06] px-2 py-1.5 md:hidden"
        >
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'bg-cyan-400/15 text-cyan-200' : 'text-slate-400'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Container */}
      <main className="relative z-20 mx-auto max-w-[1360px] space-y-10 px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
        {activeTab === 'calendar' && (
          <>
            <HeroBanner
              t={t}
              lang={lang}
              timezone={state.profile.timezone}
              nowMs={nowMs}
              activePeriod={metrics.activePeriod}
              nextPeriod={metrics.nextPeriod}
              totalEarnedTokens={metrics.totalEarned}
              maxCampaignTokens={metrics.maxCampaign}
              spentTokens={metrics.spentTokens}
              availableTokens={metrics.availableTokens}
              remainingEarnableTokens={metrics.remainingEarnable}
              completedPeriodsCount={metrics.completedPeriods}
              totalPeriodsCount={allPeriods.length}
              wishlistTotalCost={metrics.wishlistTotalCost}
              onJumpToCalendar={() => {
                const el = document.getElementById('schedule-grid');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              onJumpToRewards={() => setActiveTab('rewards')}
            />
            <div id="schedule-grid">
              <CalendarView
                t={t}
                lang={lang}
                timezone={state.profile.timezone}
                nowMs={nowMs}
                periods={allPeriods}
                claimedMilestoneIds={state.claimedMilestoneIds}
                mutedPeriodIds={state.notifications.mutedPeriodIds}
                onToggleMilestone={handleToggleMilestone}
                onToggleFullPeriod={handleToggleFullPeriod}
                onTogglePeriodMute={handleTogglePeriodMute}
                onAddCustomPeriod={handleAddCustomPeriod}
                onDeleteCustomPeriod={handleDeleteCustomPeriod}
                onExportIcs={() => downloadCalendarIcs(allPeriods, lang)}
              />
            </div>
          </>
        )}

        {activeTab === 'rewards' && (
          <RewardsView
            t={t}
            lang={lang}
            availableTokens={metrics.availableTokens}
            remainingEarnableTokens={metrics.remainingEarnable}
            redeemedRewards={state.redeemedRewards}
            wishlistRewardIds={state.wishlistRewardIds}
            onToggleWishlist={handleToggleWishlist}
            onRedeemReward={handleRedeemReward}
            onUndoRedeemReward={handleUndoRedeemReward}
          />
        )}

        {activeTab === 'notifications' && (
          <NotificationsView
            t={t}
            lang={lang}
            timezone={state.profile.timezone}
            nowMs={nowMs}
            periods={allPeriods}
            permission={permission}
            settings={state.notifications}
            pushLog={state.pushLog}
            onRequestPermission={handleRequestPermission}
            onSendTestPush={handleSendTestPush}
            onToggleLeadMinutes={handleToggleLeadMinutes}
            onToggleSound={() =>
              setState((prev) => ({
                ...prev,
                notifications: {
                  ...prev.notifications,
                  soundEnabled: !prev.notifications.soundEnabled,
                },
              }))
            }
            onToggleStoreCloseReminder={() =>
              setState((prev) => ({
                ...prev,
                notifications: {
                  ...prev.notifications,
                  storeCloseReminder: !prev.notifications.storeCloseReminder,
                },
              }))
            }
            onEnableAllPeriods={() =>
              setState((prev) => ({
                ...prev,
                notifications: { ...prev.notifications, mutedPeriodIds: [] },
              }))
            }
            onMuteAllPeriods={() =>
              setState((prev) => ({
                ...prev,
                notifications: {
                  ...prev.notifications,
                  mutedPeriodIds: allPeriods.map((p) => p.id),
                },
              }))
            }
            onTogglePeriodMute={handleTogglePeriodMute}
            onMarkAllRead={() =>
              setState((prev) => ({
                ...prev,
                pushLog: prev.pushLog.map((entry) => ({ ...entry, read: true })),
              }))
            }
            onClearHistory={() =>
              setState((prev) => ({
                ...prev,
                pushLog: [],
              }))
            }
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            t={t}
            profile={state.profile}
            onUpdateProfile={handleUpdateProfile}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-20 mt-12 border-t border-sky-200/10 py-6">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>{t.footer.disclaimer}</p>
          <a
            href={OFFICIAL_NEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-cyan-300 whitespace-nowrap shrink-0"
          >
            <span>{t.footer.sourceLink}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </footer>

      <PushToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
