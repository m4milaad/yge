import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data';

// AI answer engines are allowed on purpose: being quoted by them is part of the GEO plan.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/checkout', '/login', '/signup'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
