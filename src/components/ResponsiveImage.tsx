import { IMAGE_META, IMAGE_WIDTHS, imageUrl, type ImageName } from '../data/images';

interface ResponsiveImageProps {
  name: ImageName;
  alt: string;
  /** Describes the rendered width so the browser picks the smallest adequate file. */
  sizes: string;
  /** Only the hero photo should be eager; everything else lazy-loads. */
  eager?: boolean;
  className?: string;
}

export function ResponsiveImage({ name, alt, sizes, eager = false, className }: ResponsiveImageProps) {
  const { width, height } = IMAGE_META[name];
  const fallbackWidth = IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];

  return (
    <img
      src={imageUrl(name, fallbackWidth)}
      srcSet={IMAGE_WIDTHS.map((w) => `${imageUrl(name, w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      className={className}
    />
  );
}
