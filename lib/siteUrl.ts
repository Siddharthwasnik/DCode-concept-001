/**
 * Resolves the canonical site URL from environment variables without inventing
 * a fake production domain.
 */
export function getSiteUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL;
  if (!raw) return undefined;
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed || trimmed === 'MY_APP_URL') return undefined;
  try {
    const parsed = new URL(trimmed);
    return parsed.origin + parsed.pathname.replace(/\/+$/, '');
  } catch {
    return undefined;
  }
}

export function getSitemapBaseUrl(): string {
  return getSiteUrl() ?? 'http://localhost:3000';
}
