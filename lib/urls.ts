const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');
const normalizedBasePath = rawBasePath
  ? rawBasePath.startsWith('/')
    ? rawBasePath
    : `/${rawBasePath}`
  : '';

const siteUrlEnv = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/$/, '');
const siteUrlWithBasePath = siteUrlEnv ? `${siteUrlEnv}${normalizedBasePath}` : '';
const fallbackOrigin = (siteUrlEnv || 'http://localhost:3000').replace(/\/$/, '');

const ensureLeadingSlash = (path: string) => (path.startsWith('/') ? path : `/${path}`);

export const basePath = normalizedBasePath;
export const siteUrl = siteUrlEnv;
export const siteUrlWithBase = siteUrlWithBasePath;
export const metadataBase = new URL(`${fallbackOrigin}${normalizedBasePath}`);

export const withBasePath = (path: string) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  const normalized = ensureLeadingSlash(path);
  return `${normalizedBasePath}${normalized}` || normalized;
};

export const absoluteUrl = (path: string) => {
  if (!path) return `${fallbackOrigin}${normalizedBasePath}`;
  if (path.startsWith('http')) return path;
  const normalized = ensureLeadingSlash(path);
  const origin = siteUrlEnv || fallbackOrigin;
  return `${origin}${normalizedBasePath}${normalized}`;
};

export const canonicalForPath = (path: string) => {
  const normalized = ensureLeadingSlash(path || '/');
  const origin = siteUrlEnv || fallbackOrigin;
  return `${origin}${normalizedBasePath}${normalized}`;
};
