import type { LocalizedText } from '@/shared/i18n/use-format';

type Section = { heading: LocalizedText; body: LocalizedText };
type InfoPage = { id: string; title: LocalizedText; sections: Section[] };

/**
 * Sample text written for the assessment. The legal pages need the company's approved wording
 * before any real use.
 */
export const INFO_PAGES: InfoPage[] = [
  {
    id: 'about',
    title: { en: 'About us', ar: 'من نحن' },
    sections: [
      {
        heading: { en: 'Your next car, in one place', ar: 'سيارتك القادمة في مكان واحد' },
        body: {
          en: 'Watani Auto helps you explore popular brands, reserve a car and follow your booking until delivery.',
          ar: 'يساعدك وطني أوتو على تصفح أشهر العلامات وحجز سيارتك ومتابعة الحجز حتى التسليم.',
        },
      },
    ],
  },
  {
    id: 'faq',
    title: { en: 'FAQs', ar: 'الأسئلة الشائعة' },
    sections: [
      {
        heading: { en: 'How do I reserve a car?', ar: 'كيف أحجز سيارة؟' },
        body: {
          en: 'Open a car, choose Reserve now, review the price and confirm. You need to log in first.',
          ar: 'افتح صفحة السيارة واختر «احجز الآن»، ثم راجع السعر وأكّد الحجز. يلزم تسجيل الدخول أولًا.',
        },
      },
      {
        heading: { en: 'Which documents do I need?', ar: 'ما المستندات المطلوبة؟' },
        body: {
          en: 'Upload your National ID and driving licence from the booking page.',
          ar: 'ارفع الهوية الوطنية ورخصة القيادة من صفحة الحجز.',
        },
      },
      {
        heading: { en: 'What if a document is rejected?', ar: 'ماذا لو رُفض أحد المستندات؟' },
        body: {
          en: 'Take a clearer photo and upload it again from the same page.',
          ar: 'التقط صورة أوضح وأعد رفعها من الصفحة نفسها.',
        },
      },
    ],
  },
  {
    id: 'privacy',
    title: { en: 'Privacy policy', ar: 'سياسة الخصوصية' },
    sections: [
      {
        heading: { en: 'What we collect', ar: 'ما نجمعه' },
        body: {
          en: 'We store your name, email, mobile number, bookings and the documents you upload.',
          ar: 'نحفظ اسمك وبريدك الإلكتروني ورقم جوالك وحجوزاتك والمستندات التي ترفعها.',
        },
      },
      {
        heading: { en: 'Who can see it', ar: 'من يمكنه الاطلاع عليها' },
        body: {
          en: 'Only you and the staff who handle your booking can see your documents.',
          ar: 'لا يطّلع على مستنداتك سواك والموظفون المسؤولون عن حجزك.',
        },
      },
    ],
  },
  {
    id: 'terms',
    title: { en: 'Terms and conditions', ar: 'الشروط والأحكام' },
    sections: [
      {
        heading: { en: 'Using the app', ar: 'استخدام التطبيق' },
        body: {
          en: 'Give correct details when you register, and keep your password private.',
          ar: 'أدخل بيانات صحيحة عند التسجيل، وحافظ على سرية كلمة المرور.',
        },
      },
      {
        heading: { en: 'Prices', ar: 'الأسعار' },
        body: {
          en: 'Car prices are shown before VAT. The booking page shows the total with 15% VAT.',
          ar: 'تُعرض أسعار السيارات قبل ضريبة القيمة المضافة، وتعرض صفحة الحجز الإجمالي شاملًا ضريبة 15%.',
        },
      },
    ],
  },
  {
    id: 'cancellation',
    title: { en: 'Cancellation policy', ar: 'سياسة الإلغاء' },
    sections: [
      {
        heading: { en: 'When you can cancel', ar: 'متى يمكنك الإلغاء' },
        body: {
          en: 'You can cancel until your documents are verified. The reservation fee is then refunded.',
          ar: 'يمكنك الإلغاء قبل التحقق من مستنداتك، وتُرد إليك رسوم الحجز بعد ذلك.',
        },
      },
    ],
  },
];
