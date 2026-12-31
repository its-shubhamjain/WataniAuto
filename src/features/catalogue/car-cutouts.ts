import changanAlsvin from '@/assets/images/cars/changan-alsvin.png';
import changanCs85 from '@/assets/images/cars/changan-cs85.png';
import changanCs95 from '@/assets/images/cars/changan-cs95.png';
import changanHunter from '@/assets/images/cars/changan-hunter.png';
import changanUniK from '@/assets/images/cars/changan-uni-k.png';
import changanUniT from '@/assets/images/cars/changan-uni-t.png';

/**
 * Side views on a transparent background, by model id, for the brand panel.
 * A model without one shows its photo. To add one: import the picture and list it here.
 */
export const carCutouts: Partial<Record<string, number>> = {
  'changan-alsvin': changanAlsvin,
  'changan-cs85': changanCs85,
  'changan-cs95': changanCs95,
  'changan-hunter': changanHunter,
  'changan-uni-k': changanUniK,
  'changan-uni-t': changanUniT,
};
