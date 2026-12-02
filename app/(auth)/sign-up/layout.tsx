import type { Metadata } from 'next';
import { LCX_AI } from '@/lib/site-metadata';

export const metadata: Metadata = {
  title: 'Sign up',
  description: `Create your ${LCX_AI.siteName} account.`,
};

export default function SignUpLayout({ children }: { children: React.ReactNode }) {
  return children;
}