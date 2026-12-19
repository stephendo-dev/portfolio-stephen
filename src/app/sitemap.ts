import type { MetadataRoute } from 'next';
import { abouts } from '#velite';
import { SITE_URL } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/portfolio` },
    ...abouts.map(({ title }) => ({ url: `${SITE_URL}/about/${title}` })),
  ];
}
