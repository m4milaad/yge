import type { MetadataRoute } from 'next';
import { services, SITE_URL } from '@/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' = 'monthly') => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency, priority });
  return [
    page('/', 1, 'weekly'),
    page('/business-solutions', 0.9),
    ...services.map((s) => page(s.link, 0.8)),
    page('/contact', 0.8),
    page('/shop/all', 0.7, 'weekly'),
    page('/shop/stationery', 0.6),
    page('/shop/office-essentials', 0.6),
    page('/shop/school-supplies', 0.6),
  ];
}
