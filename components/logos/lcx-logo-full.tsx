import { cn } from '@/lib/utils';
import { withBasePath } from '@/lib/base-path';

const LOGO_SRC = withBasePath('/lcx-logo-full.png');
const LOGO_WIDTH = 452;
const LOGO_HEIGHT = 231;

/**
 * Official LCX full wordmark (raster from brand assets — not redrawn).
 */
export function LCXLogoFull({
  className,
  height = 48,
  color: _color,
  title = 'LCX',
}: {
  className?: string;
  height?: number;
  color?: string;
  title?: string;
}) {
  const width = Math.round((LOGO_WIDTH / LOGO_HEIGHT) * height);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO_SRC}
      alt={title}
      width={width}
      height={height}
      className={cn('w-auto shrink-0 object-contain', className)}
      style={{ height, width: 'auto' }}
      decoding="async"
    />
  );
}