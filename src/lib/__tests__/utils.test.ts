import { describe, expect, it } from 'vitest';

import { cn } from '../utils';

describe('cn responsive sizing', () => {
  it.each([
    ['h-control', 'h-10'],
    ['px-panel', 'px-3'],
    ['py-section', 'py-6'],
    ['px-page-gutter', 'px-2'],
    ['any-pointer-coarse:min-w-touch', 'any-pointer-coarse:min-w-8'],
  ])('lets component consumers override %s with %s', (base, override) => {
    expect(cn(base, override)).toBe(override);
  });

  it('preserves touch sizing when overriding only mouse sizing', () => {
    expect(cn('h-control any-pointer-coarse:min-h-touch', 'h-10')).toBe('any-pointer-coarse:min-h-touch h-10');
  });
});
