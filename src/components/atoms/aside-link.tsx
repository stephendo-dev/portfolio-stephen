'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

import { cn } from '@/lib/utils';

interface AsideLinkProps {
  href: string;
  /** The route segment under the layout that this link points to. */
  segment: string;
  children: React.ReactNode;
  className?: string;
}

export const AsideLink = ({
  href,
  segment,
  children,
  className,
}: AsideLinkProps) => {
  const isActive = useSelectedLayoutSegment() === segment;

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'w-full transition-colors flex items-center gap-x-2.5 px-5 py-1 hover:bg-primary/10',
        isActive
          ? 'text-foreground bg-primary/10'
          : 'text-muted-foreground hover:text-foreground',
        className,
      )}
    >
      {children}
    </Link>
  );
};
