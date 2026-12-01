import { DropPeriod, Lang } from '../types';
import { getPeriodMaxTokens } from '../data/campaignData';

export type BrowserPushPermission = 'granted' | 'denied' | 'default' | 'unsupported';

let swRegistration: ServiceWorkerRegistration | null = null;

export function getBrowserPushPermission(): BrowserPushPermission {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission as BrowserPushPermission;
}

export async function registerPushServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return null;
  }
  try {
    const baseHref = new URL('./', window.location.href).href;
    const swUrl = new URL('sw.js', baseHref).href;
    swRegistration = await navigator.serviceWorker.register(swUrl, { scope: baseHref });
    return swRegistration;
  } catch {
    return null;
  }
}

export async function requestBrowserPushPermission(): Promise<BrowserPushPermission> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  try {
    await registerPushServiceWorker();
    const result = await Notification.requestPermission();
    return result as BrowserPushPermission;
  } catch {
    return 'unsupported';
  }
}

export async function dispatchSystemPush(
  title: string,
  body: string,
  tag?: string
): Promise<'push' | 'in-app'> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'in-app';
  }
  if (Notification.permission !== 'granted') {
    return 'in-app';
  }

  const iconUrl = new URL('favicon.svg', new URL('./', window.location.href)).href;

  try {
    const reg = swRegistration || (await registerPushServiceWorker());
    if (reg && 'showNotification' in reg) {
      await reg.showNotification(title, {
        body,
        icon: iconUrl,
        badge: iconUrl,
        tag: tag || `festive-drop-${Date.now()}`,
        silent: false,
        data: { url: window.location.href },
      });
      return 'push';
    }
    new Notification(title, {
      body,
      icon: iconUrl,
      tag: tag || `festive-drop-${Date.now()}`,
    });
    return 'push';
  } catch {
    return 'in-app';
  }
}

export function playFrostChime(): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes = [659.25, 880, 1318.51]; // Crisp E5 - A5 - E6 icy triad
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.5);
    });

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Ignore audio context autoplay restrictions silently
  }
}

function toIcsUtc(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

export function downloadCalendarIcs(periods: DropPeriod[], lang: Lang): void {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Festive Token Store Winter 2026//WoT Tracker//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:WoT Festive Token Store Winter 2026',
  ];

  const stamp = toIcsUtc(new Date().toISOString());

  periods.forEach((p) => {
    const tokens = getPeriodMaxTokens(p);
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${p.id}@festive-token-store-2026`);
    lines.push(`DTSTAMP:${stamp}`);
    lines.push(`DTSTART:${toIcsUtc(p.startIso)}`);
    lines.push(`DTEND:${toIcsUtc(p.endIso)}`);
    lines.push(`SUMMARY:${p.title[lang]} (+${tokens})`);
    lines.push(`DESCRIPTION:${p.description[lang].replace(/\n/g, '\\n')}\\n${p.streamUrl}`);
    lines.push('BEGIN:VALARM');
    lines.push('TRIGGER:-PT15M');
    lines.push('ACTION:DISPLAY');
    lines.push(`DESCRIPTION:${p.title[lang]}`);
    lines.push('END:VALARM');
    lines.push('END:VEVENT');
  });

  lines.push('END:VCALENDAR');

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'wot-festive-token-store-winter-2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
