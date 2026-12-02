import type { Metadata } from 'next';
import { LCX_AI } from '@/lib/site-metadata';

export const metadata: Metadata = {
  title: 'Settings',
  description: `Manage your ${LCX_AI.siteName} account and preferences.`,
};

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return children;
}