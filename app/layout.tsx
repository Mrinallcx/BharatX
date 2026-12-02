import './globals.css';
import 'katex/dist/katex.min.css';
import 'leaflet/dist/leaflet.css';

import { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Inter, Baumans, Libre_Baskerville } from 'next/font/google';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Toaster } from '@/components/ui/sonner';
// import { Databuddy } from '@databuddy/sdk';

import { Providers } from './providers';
import { LCX_AI, getAppOrigin } from '@/lib/site-metadata';
import { withBasePath } from '@/lib/base-path';

export const metadata: Metadata = {
  metadataBase: new URL(getAppOrigin()),
  applicationName: LCX_AI.applicationName,
  title: {
    default: LCX_AI.title,
    template: LCX_AI.titleTemplate,
  },
  description: LCX_AI.description,
  authors: [{ name: LCX_AI.publisher, url: LCX_AI.lcxUrl }],
  creator: LCX_AI.creator,
  publisher: LCX_AI.publisher,
  category: 'finance',
  openGraph: {
    type: 'website',
    url: getAppOrigin(),
    siteName: LCX_AI.siteName,
    title: LCX_AI.title,
    description: LCX_AI.tagline,
    locale: 'en_US',
    images: [
      {
        url: withBasePath('/opengraph-image.jpg'),
        width: 1024,
        height: 537,
        alt: LCX_AI.title,
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: LCX_AI.title,
    description: LCX_AI.tagline,
    creator: LCX_AI.creator,
    images: [
      {
        url: withBasePath('/twitter-image.jpg'),
        width: 1024,
        height: 537,
        alt: LCX_AI.title,
      },
    ],
  },
  keywords: [...LCX_AI.keywords],
  alternates: {
    canonical: getAppOrigin(),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [
      { url: withBasePath('/favicon.svg'), type: 'image/svg+xml' },
      { url: withBasePath('/favicon.ico'), sizes: 'any' },
      { url: withBasePath('/favicon-32.png'), type: 'image/png', sizes: '32x32' },
      { url: withBasePath('/icon.png'), type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: withBasePath('/apple-icon.png'), sizes: '180x180', type: 'image/png' }],
    shortcut: [withBasePath('/favicon.ico')],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F9F9F9' },
    { media: '(prefers-color-scheme: dark)', color: '#111111' },
  ],
};

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  preload: true,
  weight: 'variable',
  display: 'swap',
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin'],
  variable: '--font-be-vietnam-pro',
  preload: true,
  display: 'swap',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

const baumans = Baumans({
  subsets: ['latin'],
  variable: '--font-baumans',
  preload: true,
  display: 'swap',
  weight: ['400'],
});

const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  variable: '--font-lcx-serif',
  preload: true,
  display: 'swap',
  weight: ['400', '700'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${beVietnamPro.variable} ${baumans.variable} ${libreBaskerville.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <NuqsAdapter>
          <Providers>
            <Toaster position="top-center" />
            {children}
          </Providers>
        </NuqsAdapter>
        {/* <Databuddy clientId={process.env.DATABUDDY_CLIENT_ID!} enableBatching={true} trackSessions={true} /> */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
