import { useRef, useState } from 'react';
import { Check, Download, Globe, RotateCcw, Snowflake, Upload } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { Lang, SnowIntensity, TimezoneOption, UserProfile } from '../types';

interface ProfileViewProps {
  t: Translations;
  profile: UserProfile;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onExportBackup: () => void;
  onImportBackup: (rawJson: string) => boolean;
  onResetProgress: () => void;
}

const LANGUAGES: { code: Lang; nativeName: string; shortCode: string }[] = [
  { code: 'uk', nativeName: 'Українська', shortCode: 'UA' },
  { code: 'ru', nativeName: 'Русский', shortCode: 'RU' },
  { code: 'en', nativeName: 'English', shortCode: 'EN' },
];

const SERVERS: UserProfile['server'][] = ['EU', 'NA', 'ASIA'];

const TIMEZONES: TimezoneOption[] = [
  'local',
  'UTC',
  'Europe/Berlin',
  'Europe/Kyiv',
  'Europe/Moscow',
];

const SNOW_OPTIONS: { value: SnowIntensity; key: 'snowOff' | 'snowGentle' | 'snowBlizzard' }[] = [
  { value: 'off', key: 'snowOff' },
  { value: 'gentle', key: 'snowGentle' },
  { value: 'blizzard', key: 'snowBlizzard' },
];

export function ProfileView({
  t,
  profile,
  onUpdateProfile,
  onExportBackup,
  onImportBackup,
  onResetProgress,
}: ProfileViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportBackup(String(reader.result || ''));
      setImportStatus(ok ? 'success' : 'error');
      setTimeout(() => setImportStatus('idle'), 3500);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-2 border-b border-sky-200/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {t.profile.sectionTitle}
          </h2>
          <p className="max-w-3xl text-sm text-slate-400">{t.profile.sectionSubtitle}</p>
        </div>
        <div className="text-xs text-emerald-400/90 whitespace-nowrap">{t.profile.savedIndicator}</div>
      </div>

      {/* Prominent Quick Language Switcher */}
      <div className="rounded-xl border border-cyan-400/25 bg-[#0e182b] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-base font-semibold text-white">
              <Globe className="h-4 w-4 text-cyan-300 shrink-0" />
              <h3>{t.profile.languageTitle}</h3>
            </div>
            <p className="text-xs text-slate-400">{t.profile.languageDesc}</p>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:w-auto">
            {LANGUAGES.map((item) => {
              const active = profile.lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onUpdateProfile({ lang: item.code })}
                  aria-pressed={active}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'border-cyan-300 bg-cyan-400 text-slate-950'
                      : 'border-sky-200/15 bg-[#09111f] text-slate-200 hover:border-cyan-400/45 hover:text-cyan-200'
                  }`}
                >
                  <span className="font-mono-tabular text-xs opacity-75">{item.shortCode}</span>
                  <span>{item.nativeName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Account & Schedule Settings */}
        <div className="space-y-5 rounded-xl border border-sky-200/12 bg-[#0e1728] p-6 lg:col-span-7">
          <h3 className="text-base font-semibold text-white">{t.profile.accountTitle}</h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="wot-nickname" className="block text-xs font-medium text-slate-300">
                {t.profile.nicknameLabel}
              </label>
              <input
                id="wot-nickname"
                type="text"
                value={profile.nickname}
                onChange={(e) => onUpdateProfile({ nickname: e.target.value })}
                placeholder={t.profile.nicknamePlaceholder}
                className="mt-1.5 w-full rounded-lg border border-sky-200/15 bg-[#08101e] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-300">
                {t.profile.serverLabel}
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {SERVERS.map((srv) => {
                  const active = profile.server === srv;
                  return (
                    <button
                      key={srv}
                      type="button"
                      onClick={() => onUpdateProfile({ server: srv })}
                      className={`rounded-lg border py-2.5 font-mono-tabular text-xs font-semibold transition-colors ${
                        active
                          ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                          : 'border-white/10 bg-[#08101e] text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {srv}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="schedule-tz" className="block text-xs font-medium text-slate-300">
              {t.profile.timezoneLabel}
            </label>
            <select
              id="schedule-tz"
              value={profile.timezone}
              onChange={(e) => onUpdateProfile({ timezone: e.target.value as TimezoneOption })}
              className="mt-1.5 w-full rounded-lg border border-sky-200/15 bg-[#08101e] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz} value={tz} className="bg-[#0e1728]">
                  {tz === 'local' ? t.profile.timezoneLocal : tz}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
            <div className="space-y-0.5">
              <div className="text-sm font-medium text-white">{t.profile.twitchLinkedLabel}</div>
              <div className="text-xs text-slate-400">{t.profile.twitchLinkedDesc}</div>
            </div>
            <button
              type="button"
              onClick={() => onUpdateProfile({ twitchLinked: !profile.twitchLinked })}
              aria-pressed={profile.twitchLinked}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                profile.twitchLinked
                  ? 'border-emerald-400 bg-emerald-400/20 text-emerald-300'
                  : 'border-white/15 bg-[#08101e] text-transparent hover:border-white/30'
              }`}
            >
              <Check className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Visual Effects & Backup */}
        <div className="space-y-6 lg:col-span-5">
          {/* Winter Animation Controls */}
          <div className="space-y-4 rounded-xl border border-sky-200/12 bg-[#0e1728] p-6">
            <div className="flex items-center gap-2 text-base font-semibold text-white">
              <Snowflake className="h-4 w-4 text-cyan-300 shrink-0" />
              <h3>{t.profile.visualTitle}</h3>
            </div>
            <div className="space-y-2">
              <div className="text-xs text-slate-400">{t.profile.snowLabel}</div>
              <div className="grid grid-cols-3 gap-2">
                {SNOW_OPTIONS.map((opt) => {
                  const active = profile.snowIntensity === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onUpdateProfile({ snowIntensity: opt.value })}
                      className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                          : 'border-white/10 bg-[#08101e] text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {t.profile[opt.key]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Backup & Reset */}
          <div className="space-y-4 rounded-xl border border-sky-200/12 bg-[#0e1728] p-6">
            <h3 className="text-base font-semibold text-white">{t.profile.dataTitle}</h3>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onExportBackup}
                className="inline-flex items-center gap-2 rounded-lg border border-sky-200/15 bg-[#08101e] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200 whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t.profile.exportJson}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg border border-sky-200/15 bg-[#08101e] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200 whitespace-nowrap"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{t.profile.importJson}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {importStatus !== 'idle' && (
              <div
                className={`text-xs font-medium ${
                  importStatus === 'success' ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {importStatus === 'success' ? t.profile.importSuccess : t.profile.importError}
              </div>
            )}

            <div className="border-t border-white/[0.08] pt-4">
              <div className="text-xs text-slate-400">{t.profile.resetTitle}</div>
              {!confirmingReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  className="mt-2.5 inline-flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.profile.resetBtn}</span>
                </button>
              ) : (
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmingReset(false);
                    }}
                    className="rounded-lg bg-rose-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-400"
                  >
                    {t.profile.resetConfirm}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/5"
                  >
                    {t.profile.resetCancel}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
