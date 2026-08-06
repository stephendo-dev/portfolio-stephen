import { ExternalLink } from 'lucide-react';
import {
  Button,
  EnterAnimation,
  GlobeShowcase,
  Motion,
} from '@/components/atoms';
import { TypingHero } from '@/components/molecules';

export default function Home() {
  return (
    <section className="relative grid h-full grid-cols-1 items-center gap-8 overflow-hidden p-5 lg:grid-cols-2 lg:gap-4 xl:gap-6">
      <EnterAnimation className="z-10 max-w-xl lg:justify-self-end lg:pr-4">
        <div className="relative space-y-6 md:space-y-8">
          <TypingHero />
          <div className="space-y-2 sm:text-sm text-xs">
            <pre className="overflow-x-auto text-sm leading-relaxed text-[#24292e]">
              <code>
                <span className="text-[#6a737d]">
                  {'// you can see my Github page here'}
                </span>
                {'\n'}
                <span className="text-[#d73a49]">const</span>{' '}
                <span className="text-[#005cc5]">githubLink</span> ={' '}
                <a
                  href="https://github.com/stephendo-dev"
                  target="_blank"
                  rel="noopener"
                  className="text-[#032f62] hover:underline hover:text-[#111]"
                >
                  'https://github.com/stephendo-dev'
                </a>
              </code>
            </pre>
          </div>
          <Motion
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <Button asChild className="bg-black hover:bg-gray-800 px-6 py-3">
              <a
                href={
                  'https://sumptuous-fowl-63e.notion.site/200936644d828055927fd3a038dcfaa8'
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                View my CV here <ExternalLink className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </Motion>
        </div>
      </EnterAnimation>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center lg:pointer-events-auto lg:static lg:h-full lg:w-full lg:justify-self-start lg:-ml-24 xl:-ml-28">
        <div className="h-[50svh] w-full scale-95 opacity-20 sm:h-[58svh] sm:scale-100 sm:opacity-35 md:opacity-50 lg:h-full lg:scale-100 lg:opacity-100">
          <GlobeShowcase />
        </div>
      </div>
    </section>
  );
}
