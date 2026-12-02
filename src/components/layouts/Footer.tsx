import { useTranslationsServer } from '@/hooks/useTranslationsServer';

export const Footer = async () => {
  const { t } = await useTranslationsServer('common');

  return (
    <footer className='text-muted-foreground border-t py-6 text-center text-sm'>
      <div className='px-page-gutter container mx-auto wrap-anywhere'>
        © {new Date().getFullYear()} {t('appName')}
      </div>
    </footer>
  );
};
