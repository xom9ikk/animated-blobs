// Runs after the build: puts the ready HTML of the page into index.html, for search engines, and writes the service worker.
import { readFile, writeFile } from 'node:fs/promises';

import { generateSW } from 'workbox-build';

import page from './node_modules/.cache/page/page.cjs';

const root = '<div id="root">';
const template = await readFile('build/index.html', 'utf8');
if (!template.includes(root)) throw new Error('No root in build/index.html');
await writeFile('build/index.html', template.replace(root, () => root + page.html));

const DAY = 24 * 60 * 60;
const cache = (urlPattern, handler, cacheName, maxEntries, maxAgeSeconds = DAY, options = {}) => ({
  urlPattern,
  handler,
  options: { cacheName, expiration: { maxEntries, maxAgeSeconds, purgeOnQuotaError: true }, ...options },
});

const { count, size, warnings } = await generateSW({
  swDest: 'build/sw.js',
  globDirectory: 'build',
  globPatterns: ['**/*.{js,css,woff,woff2,png,svg,json,xml}'],
  // A name with a hash never changes what is in it.
  dontCacheBustURLsMatching: /\.[0-9a-f]{8}\./,
  ignoreURLParametersMatching: [],
  inlineWorkboxRuntime: true,
  sourcemap: false,
  skipWaiting: true,
  clientsClaim: true,
  cleanupOutdatedCaches: true,
  // The same rules the site had with next-pwa.
  runtimeCaching: [
    cache('/', 'NetworkFirst', 'start-url', 1),
    cache(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*/i, 'CacheFirst', 'google-fonts', 4, 365 * DAY),
    cache(/\.(?:eot|otf|ttc|ttf|woff|woff2|font.css)$/i, 'StaleWhileRevalidate', 'static-font-assets', 4, 7 * DAY),
    cache(/\.(?:jpg|jpeg|gif|png|svg|ico|webp)$/i, 'StaleWhileRevalidate', 'static-image-assets', 64),
    cache(/\.(?:js)$/i, 'StaleWhileRevalidate', 'static-js-assets', 32),
    cache(/\.(?:css|less)$/i, 'StaleWhileRevalidate', 'static-style-assets', 32),
    cache(/\.(?:json|xml|csv)$/i, 'NetworkFirst', 'static-data-assets', 32),
    cache(/.*/i, 'NetworkFirst', 'others', 32, DAY, { networkTimeoutSeconds: 10 }),
  ],
});
warnings.forEach((warning) => console.warn(warning));
console.log(`The service worker keeps ${count} files, ${Math.round(size / 1024)} KB`);
