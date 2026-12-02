'use client';

import Link from 'next/link';
import { LCXLogoFull } from '@/components/logos/lcx-logo-full';

export default function AuthLayout({ children }: { children: React.ReactNode }) {

  return (
    <div className="flex items-center justify-between h-screen bg-background">
      <div className="hidden lg:flex lg:w-1/2 h-full bg-muted/30 flex-col">
        <div className="flex-1 flex flex-col justify-between p-12">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2" aria-label="LCX home">
              <LCXLogoFull height={40} />
            </Link>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-semibold text-foreground mb-3">{`LCX AI Labs`}</h2>
              <p className="text-muted-foreground">The Financial Layer for Autonomous AI. AI products for humans and AI agents.</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <a href="https://lcx.ai" target="_blank" className="hover:text-foreground transition-colors">
                Open Source
              </a>
              <span>•</span>
              <span>Live Search</span>
              <span>•</span>
              <span>1M+ Searches served</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Featured on{' '}
              <a
                href="https://vercel.com/blog/ai-sdk-4-1"
                target="_blank"
                className="hover:text-foreground transition-colors"
              >
                Vercel
              </a>{' '}
              •{' '}
              <a
                href="https://lcx.ai"
                target="_blank"
                className="hover:text-foreground transition-colors"
              >
                #1 Product of the Week on Peerlist
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2 h-full flex flex-col items-center justify-center px-4 md:px-8">{children}</div>
    </div>
  );
}
