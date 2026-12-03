export const FIREBASE_DEFAULT_AUTH_DOMAIN = 'green-homework-attendance.firebaseapp.com';

const PRODUCTION_HOST = 'green-app-pearl.vercel.app';

/**
 * Auth helper pages must be served by the same host as the app on Vercel.
 * vercel.json proxies /__/auth/* there. Preview deployments use their own
 * *.vercel.app hostname so sign-in stays same-origin on that deployment too.
 * Any other host, including localhost, keeps the Firebase-hosted helper.
 */
export function resolveAuthDomain(hostname) {
  if (typeof hostname !== 'string') return FIREBASE_DEFAULT_AUTH_DOMAIN;
  const host = hostname.trim().toLowerCase();
  if (!host || host.includes(':') || host.includes('/')) {
    return FIREBASE_DEFAULT_AUTH_DOMAIN;
  }
  if (host === PRODUCTION_HOST || host.endsWith('.vercel.app')) {
    return host;
  }
  return FIREBASE_DEFAULT_AUTH_DOMAIN;
}
