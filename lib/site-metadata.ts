/**
 * Canonical LCX AI Labs branding (aligned with https://lcx.ai).
 */
import { APP_BASE_PATH, withBasePath } from '@/lib/base-path';

export const LCX_AI = {
  name: 'LCX AI Labs',
  shortName: 'LCX',
  title: 'LCX AI Labs | The Financial Layer for Autonomous AI',
  titleTemplate: '%s | LCX AI Labs',
  tagline: 'The Financial Layer for Autonomous AI.',
  description:
    'AI products for humans and AI agents. LCX AI Labs is the AI innovation unit of LCX — intelligent finance search, crypto insights, DeFi routing, and autonomous financial infrastructure.',
  siteName: 'LCX AI Labs',
  applicationName: 'LCX AI Labs',
  creator: '@LCX',
  publisher: 'LCX',
  marketingUrl: 'https://lcx.ai',
  exchangeUrl: 'https://exchange.lcx.com',
  lcxUrl: 'https://lcx.com',
  supportEmail: 'support@lcx.com',
  supportUrl: 'https://lcx.com/en/support',
  libertyDexUrl: 'https://liberty.lcx.com',
  productName: 'LCX',
  keywords: [
    'LCX',
    'LCX AI Labs',
    'lcx.ai',
    'autonomous AI',
    'financial AI',
    'AI agents',
    'crypto AI',
    'DeFi',
    'LCX Liberty DEX',
    'intelligent finance',
    'AI search',
    'finance AI search engine',
    'tokenization',
    'AI trading',
    'MCP server',
    'PayAgent',
    'Superintelligence finance',
  ],
} as const;

/** Deployed chat origin including /lcx-chat. Landing remains https://lcx.ai */
export function getAppOrigin(): string {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, '');
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}${APP_BASE_PATH}`;
  if (process.env.NODE_ENV !== 'production') return `http://localhost:3000${APP_BASE_PATH}`;
  return `${LCX_AI.marketingUrl}${APP_BASE_PATH}`;
}

/** App-root path (e.g. `/api/search`) → full URL under /lcx-chat */
export function absoluteUrl(path: string): string {
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${getAppOrigin()}${suffix}`;
}

/** QStash / server-to-server Lookout webhook */
export function lookoutApiUrl(): string {
  const ngrok = process.env.NGROK_URL?.replace(/\/$/, '');
  if (process.env.NODE_ENV === 'development' && ngrok) {
    return `${ngrok}${withBasePath('/api/lookout')}`;
  }
  return absoluteUrl('/api/lookout');
}