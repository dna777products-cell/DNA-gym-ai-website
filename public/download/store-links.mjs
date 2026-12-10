/**
 * Public store buttons. Empty or non-listing addresses stay off the page.
 */
export function publicStoreLink(kind, raw) {
  const trimmed = typeof raw === 'string' ? raw.trim() : '';
  if (!trimmed) return null;
  let url;
  try {
    url = new URL(trimmed);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' || url.username || url.password) return null;
  if (kind === 'apple' && url.hostname === 'apps.apple.com' && url.pathname.length > 1) return url.toString();
  if (kind === 'google' && url.hostname === 'play.google.com' && url.pathname.startsWith('/store/apps/')) return url.toString();
  return null;
}

export function storePresentation(config) {
  return {
    apple: publicStoreLink('apple', config && config.appleAppStoreUrl),
    google: publicStoreLink('google', config && config.googlePlayUrl),
  };
}
