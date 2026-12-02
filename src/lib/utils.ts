import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const mergeTailwind = extendTailwindMerge({
  extend: { theme: { spacing: ['control', 'page-gutter', 'panel', 'section', 'touch'] } },
});

export function cn(...inputs: ClassValue[]) {
  return mergeTailwind(clsx(inputs));
}
