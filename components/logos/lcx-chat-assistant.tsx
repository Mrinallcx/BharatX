'use client';

import { cn } from '@/lib/utils';
import { withBasePath } from '@/lib/base-path';

const ICON_PX = 28;
const CHAT_ICON_SRC = withBasePath('/lcx-icon-square.png');

function LcxChatSquareIcon({
  className,
  alt,
}: {
  className?: string;
  alt: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={CHAT_ICON_SRC}
      alt={alt}
      width={ICON_PX}
      height={ICON_PX}
      decoding="async"
      className={cn('size-7 shrink-0 rounded-md object-cover self-start', className)}
    />
  );
}

/** Square LCX mark beside user messages in chat */
export function LcxUserChatIcon({ className }: { className?: string }) {
  return <LcxChatSquareIcon alt="You" className={className} />;
}

/** Same square mark beside assistant messages (one visual treatment in chat) */
export function LcxChatAssistantIcon({ className }: { className?: string }) {
  return <LcxChatSquareIcon alt="LCX" className={className} />;
}

/** @deprecated Use {@link LcxChatAssistantIcon} */
export const LCXLogoHeader = () => <LcxChatAssistantIcon />;