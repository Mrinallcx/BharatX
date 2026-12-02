import { cn } from '@/lib/utils';
import { withBasePath } from '@/lib/base-path';

const ICON_SRC = withBasePath('/lcx-icon.png');
const ICON_NATURAL = 294;

/**
 * Official LCX mark (raster from brand assets — not redrawn).
 */
export function LCXMark({
  className,
  width,
  height,
  color: _color,
  title = 'LCX',
}: {
  className?: string;
  width?: number;
  height?: number;
  /** Kept for API compatibility; official asset color is fixed */
  color?: string;
  title?: string;
}) {
  const w = width ?? height ?? ICON_NATURAL;
  const h = height ?? width ?? ICON_NATURAL;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={ICON_SRC}
      alt={title}
      width={w}
      height={h}
      className={cn('shrink-0 object-contain', className)}
      decoding="async"
    />
  );
}