import { Workbox } from 'workbox-window';

// The worker itself is written by postbuild.mjs. Its address must stay, or visitors go on seeing the old site.
export const registerServiceWorker = () => {
  if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;

  const workbox = new Workbox('/sw.js', { scope: '/' });
  workbox.addEventListener('activated', async ({ isUpdate }) => {
    // The first visit puts the page into the cache, so that it opens without a network.
    if (!isUpdate && !(await caches.keys()).includes('start-url')) fetch('/');
  });
  workbox.register();
};
