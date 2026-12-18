'use client';

import { Button } from '@/components/atoms';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="flex items-center justify-center flex-col overflow-y-auto p-5 text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
        Something went wrong :(
      </h1>
      <p className="mt-6 text-base leading-7 text-muted-foreground">
        This page could not be shown.
      </p>
      <Button className="mt-6" onClick={reset}>
        Try again
      </Button>
    </section>
  );
}
