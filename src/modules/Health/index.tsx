import { useTranslationsServer } from '@/hooks/useTranslationsServer';

import { PageHeader } from '@/components/common';
import { HealthStatusCard } from './components/HealthStatusCard';
import { ProxyExampleCard } from './components/ProxyExampleCard';

const Health = async () => {
  const { t } = await useTranslationsServer('health');

  return (
    <div className='space-y-section'>
      <PageHeader title={t('title')} description={t('description')} />
      <HealthStatusCard />
      <ProxyExampleCard />
    </div>
  );
};

export default Health;
