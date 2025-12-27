import type { MetadataRoute } from 'next';
import { basePath, canonicalForPath, siteUrl, siteUrlWithBase } from '@/lib/urls';

const routes = ['/', '/about', '/admissions', '/campus', '/calendar', '/disclosure', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const fallbackOrigin = siteUrl || 'http://localhost:3000';
  const originWithBase = siteUrlWithBase || `${fallbackOrigin}${basePath}`;
  const lastModified = new Date();

  return routes.map((route) => ({
    url: siteUrl ? canonicalForPath(route) : `${originWithBase}${route}`,
    lastModified,
  }));
}
