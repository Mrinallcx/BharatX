import type { Metadata } from 'next';
import { LCX_AI } from '@/lib/site-metadata';
import { withBasePath } from '@/lib/base-path';

export const metadata: Metadata = {
  title: 'About',
  description: LCX_AI.description,
  openGraph: {
    title: `About | ${LCX_AI.siteName}`,
    description: LCX_AI.tagline,
    images: [{ url: withBasePath('/opengraph-image.jpg'), width: 1024, height: 537, type: 'image/jpeg' }],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}