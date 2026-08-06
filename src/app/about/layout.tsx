import { Suspense } from 'react';
import { SiTypescript } from 'react-icons/si';
import { abouts } from '#velite';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AsideLink,
  EnterAnimation,
} from '@/components/atoms';

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="grid grid-cols-12 overflow-hidden h-full">
      <aside className="md:col-span-3 lg:col-span-2 border-r border-lines md:block hidden overflow-y-auto">
        <Accordion type="single" collapsible defaultValue="about">
          <AccordionItem value={'about'} defaultChecked>
            <AccordionTrigger className="border-b border-lines px-5 py-2.5 text-left">
              About Me
            </AccordionTrigger>
            <AccordionContent className="mt-5 space-y-1">
              <EnterAnimation>
                {abouts.map(({ title }) => (
                  <EnterAnimation key={title}>
                    <Suspense fallback={<>Loading...</>}>
                      <AsideLink href={title} key={title} title={title}>
                        <SiTypescript className="w-4 h-4 shrink-0" />
                        {title}
                      </AsideLink>
                    </Suspense>
                  </EnterAnimation>
                ))}
              </EnterAnimation>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </aside>
      <section className="md:col-span-9 lg:col-span-10 col-span-12 overflow-y-auto relative h-full">
        <div className="md:hidden border-b border-lines px-2 py-2 overflow-x-auto">
          <nav className="flex items-center gap-1 min-w-max">
            {abouts.map(({ title }) => (
              <Suspense key={title} fallback={<>Loading...</>}>
                <AsideLink
                  href={`/about/${title}`}
                  title={title}
                  className="rounded-md px-3 py-1.5 whitespace-nowrap"
                >
                  <SiTypescript className="w-4 h-4 shrink-0" />
                  {title}
                </AsideLink>
              </Suspense>
            ))}
          </nav>
        </div>
        {children}
      </section>
    </section>
  );
}
