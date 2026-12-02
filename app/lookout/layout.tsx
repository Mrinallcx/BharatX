import React from 'react';
import type { Metadata } from 'next';
import { LCX_AI, getAppOrigin } from '@/lib/site-metadata';
import { withBasePath } from '@/lib/base-path';

export const metadata: Metadata = {
  title: 'Lookout — Automated financial intelligence',
  description:
    'Schedule automated searches and get notified when they complete. Monitor markets, track developments, and stay informed with LCX AI Labs Lookout.',
  keywords: [
    'LCX Lookout',
    'automated search',
    'monitoring',
    'scheduled queries',
    'AI lookouts',
    'finance monitoring',
    'trend tracking',
  ],
  openGraph: {
    title: `Lookout | ${LCX_AI.siteName}`,
    description: LCX_AI.tagline,
    type: 'website',
    url: `${getAppOrigin()}/lookout`,
    siteName: LCX_AI.siteName,
    images: [{ url: withBasePath('/opengraph-image.jpg'), width: 1024, height: 537, type: 'image/jpeg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Lookout | ${LCX_AI.siteName}`,
    description: LCX_AI.tagline,
    creator: LCX_AI.creator,
    images: [withBasePath('/twitter-image.jpg')],
  },
};

interface LookoutLayoutProps {
  children: React.ReactNode;
}

export default function LookoutLayout({ children }: LookoutLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col min-h-screen">
        <main className="flex-1" role="main" aria-label="Lookout management">
          {children}
        </main>
      </div>
    </div>
  );
}