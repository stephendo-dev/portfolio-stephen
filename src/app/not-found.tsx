import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/atoms';

const title = '404';
const description = 'Sorry, I couldn’t find the page you’re looking for.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
  twitter: { title, description },
};

export default function NotFound() {
  return (
    <section className="flex items-center justify-center flex-col overflow-y-auto p-5">
      <div className="relative text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          Page not found :(
        </h1>
        <p className="mt-6 text-base leading-7 text-muted-foreground">
          {description}
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Back to home</Link>
        </Button>
        <div className="absolute w-full h-full bg-secondary blur-2xl top-0 left-0 -z-10 rounded-full" />
      </div>
    </section>
  );
}
