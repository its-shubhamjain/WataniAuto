import { z } from 'zod';

import { getList } from '@/services/firebase/get-list';
import { collection, db, doc, getDoc, orderBy, query } from '@/services/firebase/sdk';

const localizedText = z.object({ en: z.string(), ar: z.string() });

export const BODY_TYPES = ['hatchback', 'sedan', 'suv', 'pickup'] as const;
export type BodyType = (typeof BODY_TYPES)[number];

const brandSchema = z.object({ id: z.string(), name: localizedText, order: z.number() });

const modelSchema = z.object({
  id: z.string(),
  brandId: z.string(),
  brandName: localizedText,
  name: z.string(),
  bodyType: z.enum(BODY_TYPES),
  /** In halalas. */
  price: z.number().int().positive(),
  reserveFee: z.number().int().positive(),
  featured: z.boolean(),
  imageUrl: z.string().nullable(),
  engine: localizedText,
  transmission: localizedText,
  fuel: localizedText,
  description: localizedText,
  colours: z.array(z.object({ name: localizedText, hex: z.string() })),
  specs: z.array(z.object({ label: localizedText, value: localizedText })),
});

export type Brand = z.infer<typeof brandSchema>;
export type CarModel = z.infer<typeof modelSchema>;

export const catalogueRepository = {
  getBrands: async () => {
    const entries = await getList(query(collection(db, 'brands'), orderBy('order')));
    return entries.map((entry) => brandSchema.parse(entry));
  },
  getModels: async () => {
    const entries = await getList(query(collection(db, 'models'), orderBy('order')));
    return entries.map((entry) => modelSchema.parse(entry));
  },
  /** Null when no model has this id, such as in an old link. */
  getModel: async (id: string) => {
    const snapshot = await getDoc(doc(db, 'models', id));
    const data = snapshot.data();
    return data ? modelSchema.parse({ id: snapshot.id, ...data }) : null;
  },
};
