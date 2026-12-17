'use client';

import { useEffect, useRef, useState } from 'react';
import Typed from 'typed.js';

const INTRO = "Hello world. I'm";
const NAME = 'STEPHEN DO';
const TITLE = 'Full-stack Developer';

export function TypingHero() {
  const introRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const [titleStart, setTitleStart] = useState(false);

  useEffect(() => {
    const introEl = introRef.current;
    const nameEl = nameRef.current;
    const titleEl = titleRef.current;
    if (!introEl || !nameEl || !titleEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      introEl.textContent = INTRO;
      nameEl.textContent = NAME;
      titleEl.textContent = TITLE;
      setTitleStart(true);
      return;
    }

    const running: Typed[] = [];
    let disposed = false;

    const type = (
      el: HTMLElement,
      text: string,
      typeSpeed: number,
      onComplete?: () => void,
    ) => {
      running.push(
        new Typed(el, {
          strings: [text],
          typeSpeed,
          showCursor: !onComplete,
          cursorChar: '_',
          onComplete: () => {
            if (!disposed) onComplete?.();
          },
        }),
      );
    };

    type(introEl, INTRO, 40, () =>
      type(nameEl, NAME, 50, () => {
        setTitleStart(true);
        type(titleEl, TITLE, 40);
      }),
    );

    return () => {
      disposed = true;
      for (const typed of running) typed.destroy();
    };
  }, []);

  // The full text is always in the HTML for crawlers and screen readers. The
  // typed copy is hidden from them, and each line keeps its height while empty.
  return (
    <header>
      <p className="min-h-[1lh] text-muted-foreground text-lg font-extralight">
        <span className="sr-only">{INTRO}</span>
        <span ref={introRef} aria-hidden="true" />
      </p>
      <h1 className="min-h-[1lh] md:text-6xl sm:text-4xl text-3xl font-medium">
        <span className="sr-only">{NAME}</span>
        <span ref={nameRef} aria-hidden="true" />
      </h1>
      <h2 className="min-h-[1lh] text-muted-foreground md:text-2xl sm:text-xl text-base mt-2">
        <span className="sr-only">{TITLE}</span>
        <span aria-hidden="true">
          {titleStart && <span className="animate-pulse">&gt; </span>}
          <span ref={titleRef} />
        </span>
      </h2>
      <div className="absolute w-full h-1/2 bg-muted-foreground/10 blur-2xl top-0 left-0 -z-10 rounded-full animate-pulse" />
    </header>
  );
}
