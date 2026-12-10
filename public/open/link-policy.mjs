/** Hosts that may receive a one-time DNA Gym AI password link. */
const VERIFY_HOSTS = new Set(['auth.dnagymai.com', 'gdvxkctbcsuvbmzuzbsx.supabase.co']);
const APP_REDIRECT = 'dnagymai://auth/callback';

/**
 * Used only to choose the on-screen note.
 * A phone whose browser hides its device name can still tap Continue.
 */
export function isHandheldDevice(input) {
  const ua = (input && input.userAgent) || '';
  if (/Android|iPhone|iPod|iPad|Mobile|GSA|CriOS|FxiOS|EdgiOS/i.test(ua)) return true;
  const points = input && input.maxTouchPoints ? input.maxTouchPoints : 0;
  return points > 1 && /Macintosh|Mac OS X/i.test(ua);
}

/**
 * Returns the verify address only when it is a recovery link back into the app.
 * Anything else is ignored, so this page cannot be used as an open redirect.
 */
export function continueTarget(raw) {
  if (!raw) return null;
  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' || url.username || url.password) return null;
  if (!VERIFY_HOSTS.has(url.hostname)) return null;
  if (url.pathname !== '/auth/v1/verify') return null;
  if (url.searchParams.get('type') !== 'recovery') return null;
  if (url.searchParams.get('redirect_to') !== APP_REDIRECT) return null;
  const token = url.searchParams.get('token') || '';
  if (token.length < 16) return null;
  if (url.searchParams.has('password') || url.searchParams.has('temporary_password')) return null;
  return url.toString();
}
