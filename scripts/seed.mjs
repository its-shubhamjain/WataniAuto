/** Fills the catalogue with sample data: node scripts/seed.mjs. Safe to run again, as ids are fixed. */
import { db, target } from './firebase-admin.mjs';

const both = (en, ar) => ({ en, ar });

const brands = {
  mg: both('MG', 'إم جي'),
  changan: both('Changan', 'شانجان'),
  chery: both('Chery', 'شيري'),
  faw: both('FAW', 'فاو'),
  kia: both('Kia', 'كيا'),
  gac: both('GAC', 'جي إيه سي'),
  hyundai: both('Hyundai', 'هيونداي'),
  suzuki: both('Suzuki', 'سوزوكي'),
  isuzu: both('Isuzu', 'إيسوزو'),
};

const colours = {
  grey: { name: both('Grey', 'رمادي'), hex: '#7C858D' },
  black: { name: both('Black', 'أسود'), hex: '#101214' },
  white: { name: both('White', 'أبيض'), hex: '#F2F4F5' },
  blue: { name: both('Blue', 'أزرق'), hex: '#1F4E9E' },
  red: { name: both('Red', 'أحمر'), hex: '#A3202A' },
};

// Photos from the Figma file, served by the website from public/cars.
const photographed = new Set([
  'changan-uni-k',
  'changan-uni-t',
  'changan-cs75-plus',
  'changan-cs95',
  'changan-cs85',
  'changan-hunter',
  'hyundai-tucson',
]);

// Names and the UNI-T price come from the Figma design. Other prices and figures are samples.
const models = [
  ['changan-uni-k', 'changan', 'UNI-K', 'suv', 129_900, '2.0', 226, true],
  ['changan-uni-t', 'changan', 'UNI-T', 'suv', 98_585, '1.5', 177, false],
  ['changan-cs75-plus', 'changan', 'CS75 Plus', 'suv', 94_500, '1.5', 185, false],
  ['changan-cs95', 'changan', 'CS95', 'suv', 134_000, '2.0', 230, false],
  ['changan-cs85', 'changan', 'CS85', 'suv', 104_900, '2.0', 230, false],
  ['changan-alsvin', 'changan', 'Alsvin', 'sedan', 49_900, '1.5', 105, false],
  ['changan-hunter', 'changan', 'Hunter', 'pickup', 89_900, '2.0', 224, false],
  ['mg-5', 'mg', 'MG5', 'sedan', 61_500, '1.5', 112, false],
  ['kia-picanto', 'kia', 'Picanto', 'hatchback', 48_900, '1.2', 83, false],
  ['hyundai-accent', 'hyundai', 'Accent', 'sedan', 62_700, '1.4', 100, false],
  ['suzuki-swift', 'suzuki', 'Swift', 'hatchback', 59_800, '1.2', 82, false],
  ['isuzu-d-max', 'isuzu', 'D-Max', 'pickup', 99_000, '3.0', 187, false],
  ['hyundai-tucson', 'hyundai', 'Tucson', 'suv', 109_500, '2.0', 156, false],
].map(([id, brandId, name, bodyType, price, litres, power, featured], order) => [
  id,
  {
    order,
    brandId,
    brandName: brands[brandId],
    name,
    bodyType,
    price: price * 100,
    reserveFee: 500 * 100,
    featured,
    imageUrl: photographed.has(id) ? `https://watani-auto-cbd28.web.app/cars/${id}.jpg` : null,
    engine: both(`${litres} litre petrol`, `بنزين ${litres} لتر`),
    transmission: both('Automatic', 'أوتوماتيك'),
    fuel: both('15 km/l', '15 كم/لتر'),
    description: both(
      `The ${brands[brandId].en} ${name} brings comfort and safety to daily driving. Sample description.`,
      `تجمع ${brands[brandId].ar} ${name} بين الراحة والأمان في القيادة اليومية. وصف تجريبي.`,
    ),
    colours: [colours.grey, colours.black, colours.white, order % 2 ? colours.red : colours.blue],
    specs: [
      { label: both('Power', 'القوة'), value: both(`${power} hp`, `${power} حصان`) },
      { label: both('Seats', 'المقاعد'), value: both('5', '5') },
      { label: both('Airbags', 'الوسائد الهوائية'), value: both('6', '6') },
      { label: both('Warranty', 'الضمان'), value: both('5 years', '5 سنوات') },
    ],
  },
]);

const posts = [
  ['family-suv', '2026-12-18', 'How to choose a family SUV', 'كيف تختار سيارة عائلية', 'Check the seats, boot space and safety features before you compare prices.', 'تحقق من المقاعد وسعة الصندوق ومزايا السلامة قبل مقارنة الأسعار.'],
  ['winter-trips', '2026-12-04', 'Get your car ready for winter trips', 'جهّز سيارتك لرحلات الشتاء', 'Check tyre pressure, lights and fluids before a long drive.', 'افحص ضغط الإطارات والأضواء والسوائل قبل السفر الطويل.'],
  ['documents', '2026-11-20', 'Documents you need to book a car', 'المستندات المطلوبة لحجز سيارة', 'Keep clear photos of your National ID and driving licence ready.', 'جهّز صورًا واضحة لهويتك الوطنية ورخصة القيادة.'],
];

const batch = db.batch();
Object.entries(brands).forEach(([id, name], order) => batch.set(db.collection('brands').doc(id), { name, order }));
for (const [id, model] of models) batch.set(db.collection('models').doc(id), model);
for (const [id, date, enTitle, arTitle, enBody, arBody] of posts) {
  batch.set(db.collection('posts').doc(id), { date, title: both(enTitle, arTitle), body: both(enBody, arBody) });
}
await batch.commit();
console.log(`Seeded ${Object.keys(brands).length} brands, ${models.length} models and ${posts.length} posts in the ${target}`);
