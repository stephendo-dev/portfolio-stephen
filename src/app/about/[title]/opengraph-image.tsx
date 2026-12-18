import { abouts } from '#velite';
import { ogSize, renderOgImage } from '@/lib/og-image';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'About Stephen Do';

export const dynamicParams = false;

export function generateStaticParams() {
  return abouts.map(({ title }) => ({ title }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title } = await params;
  const about = abouts.find((item) => item.title === title);
  return renderOgImage(title, about?.summary ?? 'Stephen Do');
}
