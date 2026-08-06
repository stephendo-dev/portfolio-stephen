'use client';

import { useEffect, useRef, useState } from 'react';
import Typed from 'typed.js';

export function TypingHero() {
  const introRef = useRef<HTMLParagraphElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const typedRefs = useRef<Typed[]>([]);
  const [titleStart, setTitleStart] = useState(false);

  useEffect(() => {
    if (!introRef.current || !nameRef.current || !titleRef.current) return;

    let disposed = false;

    const introTyped = new Typed(introRef.current, {
      strings: [`Hello world. I'm`],
      typeSpeed: 40,
      showCursor: false,
      onComplete: () => {
        if (disposed) return;

        const nameEl = nameRef.current;
        if (!nameEl) return;

        const nameTyped = new Typed(nameEl, {
          strings: ['STEPHEN DO'],
          typeSpeed: 50,
          showCursor: false,
          onComplete: () => {
            if (disposed) return;

            const titleEl = titleRef.current;
            if (!titleEl) return;

            setTitleStart(true);

            const titleTyped = new Typed(titleEl, {
              strings: ['Full-stack Developer'],
              typeSpeed: 40,
              cursorChar: '_',
            });
            typedRefs.current.push(titleTyped);
          },
        });
        typedRefs.current.push(nameTyped);
      },
    });

    typedRefs.current.push(introTyped);

    return () => {
      disposed = true;
      for (const typed of typedRefs.current) {
        typed.destroy();
      }
      typedRefs.current = [];
    };
  }, []);

  return (
    <header>
      <p
        ref={introRef}
        className="text-muted-foreground text-lg font-extralight"
      />
      <h1
        className="md:text-6xl sm:text-4xl text-3xl font-medium"
        aria-label="STEPHEN DO"
      >
        <span ref={nameRef} />
      </h1>
      <h2 className="text-muted-foreground md:text-2xl sm:text-xl text-base mt-2">
        {titleStart && <span className="animate-pulse">&gt; </span>}
        <span ref={titleRef} />
      </h2>
      <div className="absolute w-full h-1/2 bg-muted-foreground/10 blur-2xl top-0 left-0 -z-10 rounded-full animate-pulse" />
    </header>
  );
}
