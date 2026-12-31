import { useTranslation } from 'react-i18next';

import { AppScreen } from '@/features/shell/app-screen';
import { QueryView } from '@/shared/ui/organisms/query-view';

import { BrandGrid } from './brand-grid';
import { useBrands } from './catalogue-queries';

export function ExploreScreen() {
  const { t } = useTranslation();
  const brands = useBrands();
  return (
    <AppScreen title={t('nav.explore')}>
      <QueryView query={brands}>{(all) => <BrandGrid brands={all} />}</QueryView>
    </AppScreen>
  );
}
