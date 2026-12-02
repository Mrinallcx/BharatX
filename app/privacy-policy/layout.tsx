import type { Metadata } from 'next';
import { LCX_AI } from '@/lib/site-metadata';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${LCX_AI.siteName} collects, uses, and protects your data.`,
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}