import { ExternalLink, Github } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Button, EnterAnimation } from '@/components/atoms';

const title = 'Portfolio';
const description =
  'SlotWise: online booking for small service businesses, built end to end by Stephen Do.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/portfolio' },
  openGraph: { title, description, url: '/portfolio', type: 'website' },
  twitter: { title, description, card: 'summary_large_image' },
};

const project = {
  name: 'SlotWise',
  summary:
    'Online booking for small service businesses: a booking page for customers, a calendar for every staff member, and one dashboard for the owner.',
  details: [
    'A salon, tutor, clinic or consultant signs up, adds staff, services and working hours, and gets a public booking page.',
    'Customers pick a service, a staff member or "anyone", and a free time slot, and book without an account.',
    "Every business's data is invisible to every other one, and the database itself refuses a double booking.",
  ],
  stack: [
    'Next.js',
    'NestJS',
    'TypeScript',
    'PostgreSQL',
    'Drizzle ORM',
    'Tailwind CSS',
    'Docker',
    'Vitest',
    'Playwright',
  ],
  demo: 'https://slot-wise-xi.vercel.app',
  source: 'https://github.com/stephendo-dev/slot-wise',
  screenshots: [
    { src: '/portfolio/slotwise-landing.png', alt: 'SlotWise landing page' },
    {
      src: '/portfolio/slotwise-booking.png',
      alt: 'SlotWise booking page: service, staff and free times',
    },
    {
      src: '/portfolio/slotwise-dashboard.png',
      alt: 'SlotWise owner dashboard: the bookings of one day, by staff',
    },
  ],
};

export default function PortfolioPage() {
  const [hero, ...more] = project.screenshots;

  return (
    <section className="min-h-0 overflow-y-auto">
      <EnterAnimation className="mx-auto max-w-5xl space-y-6 p-5 md:p-8">
        <header className="space-y-2">
          <p className="font-mono text-sm text-muted-foreground">
            {'// my portfolio'}
          </p>
          <h1 className="text-3xl font-semibold sm:text-4xl">{project.name}</h1>
          <p className="max-w-2xl text-muted-foreground">{project.summary}</p>
        </header>

        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              Live demo <ExternalLink />
            </a>
          </Button>
          <Button asChild variant="ghost" className="border">
            <a href={project.source} target="_blank" rel="noopener noreferrer">
              <Github /> Source code
            </a>
          </Button>
        </div>

        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-lg border"
        >
          <Image
            src={hero.src}
            alt={hero.alt}
            width={1280}
            height={800}
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="h-auto w-full"
          />
        </a>

        <div className="grid gap-6 md:grid-cols-[3fr_2fr]">
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
            <li className="text-muted-foreground">
              The demo API sleeps when idle: the first click can take up to a
              minute.
            </li>
          </ul>
          <ul className="flex flex-wrap content-start gap-2" aria-label="Stack">
            {project.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border bg-muted px-3 py-1 font-mono text-xs"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {more.map(({ src, alt }) => (
            <Image
              key={src}
              src={src}
              alt={alt}
              width={1280}
              height={800}
              sizes="(min-width: 640px) 50vw, 100vw"
              className="h-auto w-full rounded-lg border"
            />
          ))}
        </div>
      </EnterAnimation>
    </section>
  );
}
