// Intrinsic dimensions of each photo. Used as width/height attributes so the
// browser reserves the correct space before an image loads (prevents layout shift).
export const IMAGE_META = {
  'hero-shutter': { width: 1888, height: 1248 },
  'motorized-shutter': { width: 1888, height: 1248 },
  'perforated-grill-shutter': { width: 1888, height: 1248 },
  'shutter-materials': { width: 2048, height: 1152 },
  'shutter-spares': { width: 1888, height: 1248 },
  'fitting-technician': { width: 1248, height: 1888 },
} as const;

export type ImageName = keyof typeof IMAGE_META;

// WebP renditions generated for every photo (see public/images).
export const IMAGE_WIDTHS = [640, 1200] as const;

export function imageUrl(name: ImageName, width: number): string {
  return `./images/${name}-${width}.webp`;
}
