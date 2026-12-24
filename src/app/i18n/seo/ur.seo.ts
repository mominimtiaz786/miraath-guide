import { EN_SEO } from './en.seo';
import { SeoDictionary } from './seo.types';

export const UR_SEO: SeoDictionary = {
  home: {
    title: 'اسلامی وراثت کیلکولیٹر | Miraath Guide',
    description: 'علم الفرائض کے اصولوں کے مطابق اہل ورثاء کے شرعی حصے حساب کریں اور واضح حنفی وضاحت پڑھیں۔',
    keywords: ['اسلامی وراثت کیلکولیٹر', 'وراثت کی تقسیم', 'شرعی وراثت', 'وراثت کی تقسیم کا کیلکولیٹر'],
  },
  calculator: {
    title: 'شرعی وراثت کیلکولیٹر - ورثاء کے حصے حساب کریں | Miraath Guide',
    description: 'Miraath Guide سے اہل ورثاء کے حصے معلوم کریں اور سمجھیں کہ ہر حصہ کس قاعدے سے نکلا۔',
    keywords: ['شرعی وراثت کیلکولیٹر', 'اسلامی میراث', 'ورثاء کے حصے'],
  },
  calculatorWizard: { title: 'وراثت کیلکولیٹر وزرڈ | Miraath Guide', description: 'اپنے خاندان کی صورت کے لیے رہنمائی والے سوالات کا جواب دیں۔', robots: 'noindex, follow' },
  calculatorReview: { title: 'جوابات کا جائزہ | Miraath Guide', description: 'حصے نکالنے سے پہلے خاندانی معلومات چیک کریں۔', robots: 'noindex, follow' },
  calculatorResults: { title: 'وراثت کے نتائج | Miraath Guide', description: 'دیکھیں کون وارث ہے، کون محروم ہے، اور حصے کیا ہیں۔', robots: 'noindex, follow' },
  commonCases: { title: 'اسلامی وراثت کی عام مثالیں | Miraath Guide', description: 'بیوی، والدین، اولاد، بہن بھائی اور دیگر ورثاء کی عام صورتیں دیکھیں۔' },
  learn: { title: 'اسلامی وراثت اور علم الفرائض سیکھیں | Miraath Guide', description: 'قرآنی حصے، اہل ورثاء، حجب، عول، رد اور فرائض کے بنیادی اصول سیکھیں۔' },
  methodology: { title: 'اسلامی وراثت کے حساب کا طریقہ | Miraath Guide', description: 'Miraath Guide کے حنفی قواعد، مفروضات اور تعلیمی حدود کا جائزہ لیں۔' },
  about: { title: 'Miraath Guide کا تعارف | اسلامی وراثت کیلکولیٹر', description: 'فرائض کو واضح اور آسان بنانے والے تعلیمی اسلامی وراثت کیلکولیٹر کے بارے میں جانیں۔' },
  glossary: { title: 'فرائض کی اصطلاحات | Miraath Guide', description: 'حجب، کلالہ، عول، رد اور دیگر اسلامی وراثت کی اصطلاحات کی لغت۔' },
  inheritanceGuide: {
    title: 'مفت خاندانی وراثت اسٹارٹر کٹ (انگریزی PDF) | Miraath Guide',
    description:
      'Miraath Guide کی مفت خاندانی وراثت ورک بک ڈاؤن لوڈ کریں: حنفی مثالیں، ترکہ کی چیک لسٹ اور عملی ورک شیٹس تاکہ آپ اگلے قدم کی تیاری کر سکیں۔ PDF انگریزی میں ہے۔',
    ogImage: '/images/inheritance-guide/starter-kit-cover.jpg',
  },
  privacy: { title: 'رازداری پالیسی | Miraath Guide', description: 'جانیں کہ Miraath Guide آپ کے ڈیٹا کو کیسے سنبھالتا ہے: حساب آپ کے براؤزر میں رہتا ہے۔', robots: 'noindex, follow' },
  disclaimer: { title: 'دستبرداری | Miraath Guide', description: 'Miraath Guide کے نتیجے پر اعتماد سے پہلے اہم حدود پڑھیں۔', robots: 'noindex, follow' },
  notFound: { title: 'صفحہ نہیں ملا | Miraath Guide', description: 'یہ صفحہ منتقل ہو چکا یا موجود نہیں۔', robots: 'noindex, follow' },
  // Placeholders until translated: scripts/check-translations.mjs fails while these equal English.
  guides: EN_SEO.guides,
  guideNotFound: EN_SEO.guideNotFound,
  sources: EN_SEO.sources,
  contact: EN_SEO.contact,
};
