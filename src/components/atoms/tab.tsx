import { X } from 'lucide-react';
import Link from 'next/link';
import type * as React from 'react';
import { cn } from '@/lib/utils';
import { Button } from './button';
import classes from './tab.module.css';

interface BrowserTabProps extends React.HTMLAttributes<HTMLDivElement> {
  logo: React.ReactNode;
  href: string;
  title: string;
  isActive: boolean;
  showDivider: boolean;
  /** Shows a close button when set. */
  onClose?: () => void;
}

export function BrowserTab({
  logo,
  href,
  title,
  isActive,
  showDivider,
  onClose,
  className,
  ...props
}: BrowserTabProps) {
  return (
    <div
      className={cn(
        classes.tab,
        'w-64',
        isActive ? classes['tab--active'] : 'max-sm:w-12 max-sm:shrink-0',
        className,
      )}
      {...props}
    >
      <Link
        href={href}
        aria-current={isActive ? 'page' : undefined}
        className={cn(
          'flex items-center gap-2.5 mx-1.5 p-1.5 rounded-lg cursor-default',
          onClose && 'pr-7',
          !isActive &&
            'hover:bg-chrome-hover transition duration-200 ease-linear',
        )}
      >
        <span className="shrink-0" aria-hidden="true">
          {logo}
        </span>
        {/* On a phone an inactive tab shows its icon only; its name stays for screen readers. */}
        <span
          className={cn(
            'min-w-0 text-xs font-medium truncate',
            !isActive && 'max-sm:sr-only',
          )}
        >
          {title}
        </span>
      </Link>
      {onClose && (
        <Button
          className="absolute right-3 top-1.5 size-4 hover:bg-toolbar-hover"
          variant="ghost"
          size="icon"
          aria-label={`Close ${title}`}
          onClick={onClose}
        >
          <X className="text-muted-foreground scale-80" />
        </Button>
      )}
      <span
        className={cn(
          'absolute right-0 top-1.5 bottom-3 w-[1.8px] bg-muted-foreground rounded-full z-[1] pointer-events-none transition-opacity duration-200',
          !isActive && showDivider ? 'opacity-30' : 'opacity-0',
        )}
        aria-hidden="true"
      />
    </div>
  );
}
