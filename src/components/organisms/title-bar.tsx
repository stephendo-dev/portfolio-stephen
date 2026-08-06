'use client';
import { useSelectedLayoutSegment } from 'next/navigation';
import { useState } from 'react';
import { HomeLogo, InfoLogo } from '@/assets/svg';
import { BrowserTab } from '@/components/atoms';
import { SearchBar, WindowControls } from '@/components/molecules';
import { cn } from '@/lib/utils';

interface TopBarProps {
  className?: string;
}

enum TabName {
  Home = 'home',
  About = 'about',
}

const tabs = [
  {
    id: TabName.Home,
    href: '/',
    title: 'Hello',
    logo: <HomeLogo width={16} height={16} />,
  },
  {
    id: TabName.About,
    title: 'About me',
    href: '/about',
    logo: <InfoLogo width={16} height={16} />,
  },
];

export function TitleBar({ className }: Readonly<TopBarProps>) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const segment = useSelectedLayoutSegment();

  return (
    <>
      <div
        className={cn(
            'flex w-full h-10.5 bg-[#DEE1E6] rounded-t-lg items-end',
          className,
        )}
      >
        <WindowControls />
        {tabs.map(({ href, id, title, logo }, index) => {
          const currentSegment = segment ?? '';
          const thisHref = href;
          const nextHref = tabs[index + 1]?.href;
          const isNextActive =
            currentSegment === nextHref?.slice(1) ||
            (nextHref === '/' && currentSegment === null);
          const isActive =
            currentSegment === thisHref.slice(1) ||
            (thisHref === '/' && currentSegment === null);

          return (
            <BrowserTab
              href={href}
              key={id}
              title={title}
              logo={logo}
              isActive={isActive}
              showDivider={
                hoveredIndex !== index &&
                hoveredIndex !== index + 1 &&
                !isNextActive
              }
              onPointerEnter={() => setHoveredIndex(index)}
              onPointerLeave={() => setHoveredIndex(null)}
            />
          );
        })}
      </div>
      <SearchBar />
    </>
  );
}
