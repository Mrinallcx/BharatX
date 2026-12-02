import type { Metadata } from 'next';
import { LCX_AI } from '@/lib/site-metadata';

export const metadata: Metadata = {
  title: 'Pricing',
  description: `Plans for ${LCX_AI.siteName} — ${LCX_AI.tagline}`,
  openGraph: { title: `Pricing | ${LCX_AI.siteName}`, description: LCX_AI.description },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}