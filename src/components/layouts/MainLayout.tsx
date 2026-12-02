import type { PropsWithChildren } from 'react';

import { Footer } from './Footer';
import { Header } from './Header';

export const MainLayout = ({ children }: PropsWithChildren) => (
  <div className='flex min-h-dvh flex-col'>
    <Header />
    <main className='px-page-gutter py-section container mx-auto min-w-0 flex-1'>{children}</main>
    <Footer />
  </div>
);
