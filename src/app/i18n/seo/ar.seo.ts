import { EN_SEO } from './en.seo';
import { SeoDictionary } from './seo.types';

export const AR_SEO: SeoDictionary = {
  home: {
    title: 'حاسبة المواريث الإسلامية | Miraath Guide',
    description: 'احسب أنصبة الورثة المستحقين مع Miraath Guide، حاسبة تعليمية وفق مبادئ علم الفرائض والمنهج الحنفي.',
    keywords: ['حاسبة المواريث', 'حساب الميراث', 'تقسيم الميراث', 'علم الفرائض'],
  },
  calculator: { title: 'حاسبة المواريث الشرعية - حساب أنصبة الورثة | Miraath Guide', description: 'قدّر أنصبة الورثة المستحقين وافهم سبب كل نتيجة حسابية.' },
  calculatorWizard: { title: 'معالج حاسبة المواريث | Miraath Guide', description: 'أجب عن أسئلة موجهة لحساب أنصبة الميراث في حالتك الأسرية.', robots: 'noindex, follow' },
  calculatorReview: { title: 'مراجعة الإجابات | Miraath Guide', description: 'راجع بيانات الأسرة قبل حساب أنصبة الميراث.', robots: 'noindex, follow' },
  calculatorResults: { title: 'نتائج حساب الميراث | Miraath Guide', description: 'اعرف من يرث ومن يُحجب والأنصبة الدقيقة في الحالة.', robots: 'noindex, follow' },
  commonCases: { title: 'حالات شائعة في المواريث الإسلامية | Miraath Guide', description: 'استكشف حالات مواريث تشمل الزوجين والوالدين والأبناء والبنات وغيرهم من الورثة.' },
  learn: { title: 'تعلّم المواريث الإسلامية وعلم الفرائض | Miraath Guide', description: 'تعلّم الأسس والأنصبة القرآنية والورثة والحجب والعول والرد ومبادئ علم الفرائض.' },
  methodology: { title: 'منهجية حساب المواريث الإسلامية | Miraath Guide', description: 'راجع المنهجية والافتراضات والقواعد والحدود التعليمية المستخدمة في Miraath Guide.' },
  about: { title: 'عن Miraath Guide | حاسبة المواريث الإسلامية', description: 'تعرّف على Miraath Guide، أداة تعليمية تجعل فهم الفرائض أوضح وأسهل.' },
  glossary: { title: 'مصطلحات الفرائض | Miraath Guide', description: 'مصطلحات المواريث مثل الحجب والكلالة والعول والرد وغيرها من مفاهيم علم الفرائض.' },
  inheritanceGuide: {
    title: 'حقيبة البداية المجانية في ميراث الأسرة (PDF بالإنجليزية) | Miraath Guide',
    description:
      'حمّل دليل العمل المجاني من Miraath Guide لميراث الأسرة: أمثلة على المذهب الحنفي وقوائم تحقق للتركة وأوراق عمل تطبيقية للاستعداد لخطوتك التالية. الملف بالإنجليزية.',
    ogImage: '/images/inheritance-guide/starter-kit-cover.jpg',
  },
  privacy: { title: 'سياسة الخصوصية | Miraath Guide', description: 'اعرف كيف يتعامل Miraath Guide مع بياناتك: لا حسابات ولا رفع لبيانات الحساب.', robots: 'noindex, follow' },
  disclaimer: { title: 'إخلاء المسؤولية | Miraath Guide', description: 'حدود مهمة يجب قراءتها قبل الاعتماد على نتيجة حساب في Miraath Guide.', robots: 'noindex, follow' },
  notFound: { title: 'الصفحة غير موجودة | Miraath Guide', description: 'الصفحة التي تبحث عنها ربما نُقلت أو لم تعد موجودة.', robots: 'noindex, follow' },
  // Placeholders until translated: scripts/check-translations.mjs fails while these equal English.
  guides: EN_SEO.guides,
  guideNotFound: EN_SEO.guideNotFound,
  sources: EN_SEO.sources,
  contact: EN_SEO.contact,
};
