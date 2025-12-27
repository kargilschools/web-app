import type { MetadataRoute } from 'next';
import { canonicalForPath, siteUrl } from '@/lib/urls';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: canonicalForPath('/sitemap.xml'),
    host: siteUrl || undefined,
  };
}
