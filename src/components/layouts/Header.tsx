import { useTranslationsServer } from '@/hooks/useTranslationsServer';

import { ROUTES } from '@/constants/routes';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';

export const Header = async () => {
  const { t } = await useTranslationsServer('common');

  return (
    <header className='bg-background/80 sticky top-0 z-40 border-b backdrop-blur'>
      <div className='px-page-gutter container mx-auto flex min-h-14 items-center justify-between gap-3 py-2'>
        <Link href={ROUTES.HOME} className='min-w-0 font-semibold tracking-tight wrap-anywhere'>
          {t('appName')}
        </Link>
        <div className='flex shrink-0 items-center gap-2'>
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
};
