import type { MetadataRoute } from 'next';
import { LCX_AI, getAppOrigin } from '@/lib/site-metadata';
import { APP_BASE_PATH, withBasePath } from '@/lib/base-path';

export default function manifest(): MetadataRoute.Manifest {
  const origin = getAppOrigin();

  return {
    name: LCX_AI.title,
    short_name: LCX_AI.shortName,
    description: LCX_AI.description,
    start_url: `${APP_BASE_PATH}/`,
    scope: origin + '/',
    id: origin + '/',
    display: 'standalone',
    categories: ['finance', 'search', 'ai', 'productivity'],
    background_color: '#0a0a0a',
    theme_color: '#1a56ff',
    icons: [
      {
        src: withBasePath('/favicon.svg'),
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: withBasePath('/icon-maskable.png'),
        sizes: '1024x1024',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: withBasePath('/icon-512.png'),
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: withBasePath('/favicon.ico'),
        sizes: '48x48',
        type: 'image/x-icon',
      },
      {
        src: withBasePath('/icon.png'),
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: withBasePath('/apple-icon.png'),
        sizes: '180x180',
        type: 'image/png',
      },
    ],
    screenshots: [
      {
        src: withBasePath('/opengraph-image.jpg'),
        type: 'image/jpeg',
        sizes: '1024x537',
      },
    ],
  };
}