import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { abouts } from '#velite';
import { MDXComponent } from '@/components/molecules';

interface AboutPageProps {
  params: Promise<{ title: string }>;
}

// Every page is known at build time. Anything else is a real 404: with
// loading.tsx the status would already be sent as 200 before notFound() runs.
export const dynamicParams = false;

export function generateStaticParams() {
  return abouts.map(({ title }) => ({ title }));
}

function getContent(title: string) {
  return abouts.find((about) => about.title === title);
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const about = getContent((await params).title);
  if (!about) return {};

  const { title, summary: description } = about;
  const url = `/about/${title}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Stephen',
      locale: 'en_US',
      type: 'website',
    },
    twitter: { title, description, card: 'summary_large_image' },
  };
}

export default async function Page({ params }: AboutPageProps) {
  const about = getContent((await params).title);
  if (!about) notFound();

  return (
    <>
      <h1 className="sr-only">{about.title}</h1>
      <MDXComponent code={about.code} />
    </>
  );
}
