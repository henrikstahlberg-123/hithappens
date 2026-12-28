import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

// Content refers to photos as "/images/name.jpg"; the files live in src/assets/images
// so the build can emit phone-sized WebP versions of each.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/**/*.{jpg,jpeg,png,webp}', { eager: true });

export interface Responsive { src: string; srcset?: string; width?: number; height?: number }

/** Responsive WebP sources for each path, keyed by the path as written in content. */
export async function srcsets(paths: (string | undefined)[], widths: number[], quality = 72) {
  const out: Record<string, Responsive> = {};
  for (const path of new Set(paths.filter(Boolean) as string[])) {
    const meta = files['../assets/images/' + path.replace(/^\/images\//, '')]?.default;
    if (!meta) { out[path] = { src: path }; continue; }
    const fit = widths.filter(w => w <= meta.width);
    const ws = fit.length ? fit : [meta.width];
    const largest = ws[ws.length - 1];
    const img = await getImage({ src: meta, width: largest, widths: ws, format: 'webp', quality });
    out[path] = { src: img.src, srcset: img.srcSet.attribute, width: largest, height: Math.round(largest * meta.height / meta.width) };
  }
  return out;
}
