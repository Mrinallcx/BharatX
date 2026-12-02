import type { MetadataRoute } from 'next';
import { getAppOrigin } from '@/lib/site-metadata';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getAppOrigin();
  const routes = ['', '/about', '/pricing', '/lookout', '/privacy-policy', '/terms', '/sign-in'];

  return routes.map((route) => ({
    url: `${origin}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : 0.7,
  }));
}