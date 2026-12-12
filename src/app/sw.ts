/// <reference lib="esnext" />
/// <reference lib="webworker" />
// Service worker (Serwist, Turbopack integration).
//   • precache: app shell (Next static assets), fonts, icons, /offline and /login (start_url)
//   • pages: NetworkFirst, fall back to the cache, then to /offline
//   • NEVER cache API responses or anything private / no-store (personal data)
//   • disabled in `next dev` (the provider is disabled and these rules are NetworkOnly)
import { CacheFirst, ExpirationPlugin, NetworkFirst, NetworkOnly, Serwist, StaleWhileRevalidate } from 'serwist';
import type { PrecacheEntry, RouteMatchCallbackOptions, RuntimeCaching, SerwistPlugin } from 'serwist';

// `self` is the service worker scope; __SW_MANIFEST is injected by the Serwist build
declare const self: ServiceWorkerGlobalScope & { __SW_MANIFEST: (PrecacheEntry | string)[] | undefined };

const DEV = process.env.NODE_ENV !== 'production';

// refuse to store responses that say they are private (personal data) or no-store
const noPrivate: SerwistPlugin = {
  cacheWillUpdate: async ({ response }) => {
    const cc = response.headers.get('cache-control') || '';
    return /no-store|private/i.test(cc) || response.status !== 200 ? null : response;
  },
};
const exp = (maxEntries: number, maxAgeSeconds: number) => new ExpirationPlugin({ maxEntries, maxAgeSeconds, maxAgeFrom: 'last-used' });

const isApi = ({ url, sameOrigin, request }: RouteMatchCallbackOptions) =>
  (sameOrigin && (url.pathname.startsWith('/api/') || url.pathname.startsWith('/serwist/'))) || request.headers.has('Authorization');

const runtimeCaching: RuntimeCaching[] = DEV
  ? [{ matcher: /.*/i, handler: new NetworkOnly() }]
  : [
      // 1. API / authenticated requests: network only, never stored
      { matcher: isApi, handler: new NetworkOnly() },
      // 2. fonts (self-hosted) — also precached
      { matcher: /\.(?:woff2?|ttf|otf)$/i, handler: new CacheFirst({ cacheName: 'fonts', plugins: [exp(8, 31536000)] }) },
      // 3. hashed Next assets are immutable
      { matcher: /\/_next\/static\/.+/i, handler: new CacheFirst({ cacheName: 'next-static', plugins: [exp(128, 2592000)] }) },
      { matcher: /\/_next\/image\?url=.+$/i, handler: new StaleWhileRevalidate({ cacheName: 'next-image', plugins: [exp(64, 604800)] }) },
      // 4. icons / images
      { matcher: /\.(?:png|jpg|jpeg|svg|webp|ico)$/i, handler: new StaleWhileRevalidate({ cacheName: 'images', plugins: [exp(64, 2592000)] }) },
      // 5. Next RSC payloads and HTML pages: NetworkFirst
      { matcher: ({ request, sameOrigin }) => sameOrigin && request.headers.get('RSC') === '1', handler: new NetworkFirst({ cacheName: 'pages-rsc', networkTimeoutSeconds: 4, plugins: [noPrivate, exp(32, 86400)] }) },
      { matcher: ({ request, sameOrigin }) => sameOrigin && request.destination === 'document', handler: new NetworkFirst({ cacheName: 'pages', networkTimeoutSeconds: 4, plugins: [noPrivate, exp(32, 86400)] }) },
      // 6. everything else: network only
      { matcher: /.*/i, handler: new NetworkOnly() },
    ];

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching,
  fallbacks: { entries: [{ url: '/offline', matcher: ({ request }) => request.destination === 'document' }] },
});
serwist.addEventListeners();
