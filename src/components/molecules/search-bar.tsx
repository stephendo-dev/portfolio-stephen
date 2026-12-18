'use client';

import {
  ArrowLeft,
  ArrowRight,
  LockIcon,
  RotateCw,
  StarIcon,
} from 'lucide-react';
import { useRouter, useSelectedLayoutSegments } from 'next/navigation';
import { REPO_URL } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Button } from '../atoms';
import { ThemeMenu } from './theme-menu';

const toolbarButton = 'hover:bg-toolbar-hover rounded-full';

export function SearchBar() {
  const router = useRouter();
  const page = useSelectedLayoutSegments().at(-1) ?? 'page.tsx';
  // Next.js names the segment of the 404 page `/_not-found`.
  const file = page.startsWith('/_') ? '404' : page;

  return (
    <div className="flex items-center gap-2 w-full px-3 py-1 bg-toolbar border-b">
      <div className="flex items-center shrink-0">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Go back"
          className={toolbarButton}
          onClick={() => router.back()}
        >
          <ArrowLeft />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Go forward"
          className={cn(toolbarButton, 'hidden sm:inline-flex')}
          onClick={() => router.forward()}
        >
          <ArrowRight />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Reload page"
          className={toolbarButton}
          onClick={() => window.location.reload()}
        >
          <RotateCw />
        </Button>
      </div>
      <div className="flex flex-1 min-w-0 h-7.5 items-center gap-2 px-3 bg-omnibox rounded-full">
        <LockIcon
          className="size-3 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <p className="flex-1 min-w-0 truncate text-center text-sm text-muted-foreground">
          {file} &gt; portfolio-stephen
        </p>
        <Button
          asChild
          variant="ghost"
          size="icon"
          className="hidden sm:inline-flex size-6 hover:bg-toolbar-hover rounded-full text-muted-foreground"
        >
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Star this site on GitHub"
          >
            <StarIcon />
          </a>
        </Button>
      </div>
      <ThemeMenu />
      <span
        className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gray-900 text-[10px] font-semibold text-white dark:bg-gray-100 dark:text-gray-900"
        aria-hidden="true"
      >
        SD
      </span>
    </div>
  );
}
