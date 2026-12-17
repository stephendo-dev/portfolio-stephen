import { ogSize, renderOgImage } from '@/lib/og-image';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Stephen Do, Full-stack Developer';

export default function Image() {
  return renderOgImage('Stephen Do', 'Full-stack Developer');
}
