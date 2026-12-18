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
    <section className="grid min-h-0 grid-cols-12 grid-rows-[minmax(0,1fr)] overflow-hidden">
      <aside className="md:col-span-3 lg:col-span-2 border-r md:block hidden overflow-y-auto">
        <Accordion type="single" collapsible defaultValue="about">
          <AccordionItem value="about">
            <AccordionTrigger className="border-b px-5 py-2.5 text-left">
              About Me
            </AccordionTrigger>
            <AccordionContent className="mt-5 space-y-1">
              <EnterAnimation>
                {abouts.map(({ title }) => (
                  <AsideLink
                    key={title}
                    href={`/about/${title}`}
                    segment={title}
                  >
                    <SiTypescript
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                    {title}
                  </AsideLink>
                ))}
              </EnterAnimation>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </aside>
      <section className="md:col-span-9 lg:col-span-10 col-span-12 overflow-y-auto relative">
        <div className="md:hidden border-b px-2 py-2 overflow-x-auto">
          <nav
            className="flex items-center gap-1 min-w-max"
            aria-label="About me"
          >
            {abouts.map(({ title }) => (
              <AsideLink
                key={title}
                href={`/about/${title}`}
                segment={title}
                className="rounded-md px-3 py-1.5 whitespace-nowrap"
              >
                <SiTypescript className="w-4 h-4 shrink-0" aria-hidden="true" />
                {title}
              </AsideLink>
            ))}
          </nav>
        </div>
        {children}
      </section>
    </section>
  );
}
