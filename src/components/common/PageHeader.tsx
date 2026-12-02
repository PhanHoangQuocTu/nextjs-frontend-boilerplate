import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export const PageHeader = ({ title, description, actions, className }: PageHeaderProps) => (
  <div className={cn('flex flex-wrap items-start justify-between gap-4', className)}>
    <div className='min-w-0 space-y-1 wrap-anywhere'>
      <h1 className='text-2xl font-semibold tracking-tight md:text-3xl'>{title}</h1>
      {description ? <p className='text-muted-foreground text-sm'>{description}</p> : null}
    </div>
    {actions ? <div className='flex min-w-0 flex-wrap items-center gap-2'>{actions}</div> : null}
  </div>
);
