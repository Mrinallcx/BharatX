/**
 * This app is served under lcx.ai/lcx-chat (not the domain root).
 * Next.js prefixes Link/router/Image; raw fetch('/api/...') and <img src="/..."> do not.
 */
export const APP_BASE_PATH = '/lcx-chat' as const;

export function withBasePath(path: string): string {
  if (!path) return APP_BASE_PATH;
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === APP_BASE_PATH || normalized.startsWith(`${APP_BASE_PATH}/`)) {
    return normalized;
  }
  return `${APP_BASE_PATH}${normalized}`;
}
