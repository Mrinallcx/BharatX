import type { Metadata } from 'next';
import { LCX_AI } from '@/lib/site-metadata';

export const metadata: Metadata = {
  title: 'Sign in',
  description: `Sign in to ${LCX_AI.siteName}.`,
};

export default function SignInLayout({ children }: { children: React.ReactNode }) {
  return children;
}