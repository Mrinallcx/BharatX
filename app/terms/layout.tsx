import type { Metadata } from 'next';
import { LCX_AI } from '@/lib/site-metadata';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms of use for ${LCX_AI.siteName} and related LCX AI products.`,
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}