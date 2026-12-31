import { BODY_TYPES, type BodyType, type CarModel } from './catalogue-repository';

export type ModelFilter = { type?: BodyType; brand?: string };

/** URL values can be anything, so an unknown body type means no filter. */
export const parseBodyType = (value: string | undefined) => BODY_TYPES.find((type) => type === value);

export const filterModels = (models: CarModel[], { type, brand }: ModelFilter) =>
  models.filter((model) => (!type || model.bodyType === type) && (!brand || model.brandId === brand));
