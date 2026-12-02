import type { MetadataRoute } from 'next';
import { getAppOrigin } from '@/lib/site-metadata';
import { APP_BASE_PATH } from '@/lib/base-path';

export default function robots(): MetadataRoute.Robots {
  const origin = getAppOrigin();
  return {
    rules: {
      userAgent: '*',
      allow: `${APP_BASE_PATH}/`,
    },
    sitemap: `${origin}/sitemap.xml`,
  };
}