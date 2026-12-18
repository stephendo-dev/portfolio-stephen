'use client';
import { useRouter, useSelectedLayoutSegment } from 'next/navigation';
import { useState } from 'react';
import { HomeLogo, InfoLogo, PortfolioLogo } from '@/assets/svg';
import { BrowserTab } from '@/components/atoms';
import { SearchBar, WindowControls } from '@/components/molecules';

const tabs = [
  {
    segment: null,
    href: '/',
    title: 'Hello',
    logo: <HomeLogo width={16} height={16} />,
  },
  {
    segment: 'about',
    href: '/about/personal.ts',
    title: 'About me',
    logo: <InfoLogo width={16} height={16} />,
  },
  {
    segment: 'portfolio',
    href: '/portfolio',
    title: 'Portfolio',
    logo: <PortfolioLogo width={16} height={16} />,
  },
];

export function TitleBar() {
  const router = useRouter();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const currentSegment = useSelectedLayoutSegment();

  return (
    <header>
      <nav
        className="flex w-full h-10.5 bg-chrome rounded-t-lg items-end"
        aria-label="Main"
      >
        <WindowControls />
        {tabs.map(({ href, segment, title, logo }, index) => {
          const isActive = currentSegment === segment;
          const nextTab = tabs[index + 1];
          const isNextActive = nextTab?.segment === currentSegment;

          return (
            <BrowserTab
              href={href}
              key={href}
              title={title}
              logo={logo}
              isActive={isActive}
              showDivider={
                hoveredIndex !== index &&
                hoveredIndex !== index + 1 &&
                !isNextActive
              }
              // Closing a tab goes back home, so home itself has no close button.
              onClose={
                isActive && href !== '/' ? () => router.push('/') : undefined
              }
              onPointerEnter={() => setHoveredIndex(index)}
              onPointerLeave={() => setHoveredIndex(null)}
            />
          );
        })}
      </nav>
      <SearchBar />
    </header>
  );
}
