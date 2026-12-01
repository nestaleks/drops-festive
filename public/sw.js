/* Service Worker for Festive Token Store Winter 2026 Push Notifications (GitHub Pages subpath-safe) */

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
  const scopeUrl = self.registration.scope || './';
  const iconUrl = new URL('favicon.svg', scopeUrl).href;

  let payload = {
    title: 'Festive Token Store 2026',
    body: 'A new Twitch Drops period is now live!',
    tag: 'festive-drop-alert',
    url: scopeUrl,
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = { ...payload, ...parsed };
    } catch {
      payload.body = event.data.text();
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: iconUrl,
      badge: iconUrl,
      tag: payload.tag,
      renotify: true,
      requireInteraction: false,
      data: { url: payload.url || scopeUrl },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const scopeUrl = self.registration.scope || './';
  const targetUrl = (event.notification.data && event.notification.data.url) || scopeUrl;

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
