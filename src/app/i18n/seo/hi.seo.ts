import { EN_SEO } from './en.seo';
import { SeoDictionary } from './seo.types';

export const HI_SEO: SeoDictionary = {
  home: {
    title: 'इस्लामी विरासत कैलकुलेटर | Miraath Guide',
    description: 'Ilm al-Faraid के सिद्धांतों के अनुसार पात्र वारिसों के हिस्से निकालें और हनफ़ी नियमों की स्पष्ट व्याख्या पढ़ें।',
    keywords: ['इस्लामी विरासत कैलकुलेटर', 'शरिया विरासत', 'मुस्लिम विरासत गणना'],
  },
  calculator: { title: 'शरिया विरासत कैलकुलेटर - वारिसों के हिस्से निकालें | Miraath Guide', description: 'पात्र वारिसों के हिस्से अनुमानित करें और जानें कि गणना कैसे हुई।' },
  calculatorWizard: { title: 'विरासत कैलकुलेटर विज़ार्ड | Miraath Guide', description: 'अपने पारिवारिक मामले के लिए निर्देशित प्रश्नों का उत्तर दें।', robots: 'noindex, follow' },
  calculatorReview: { title: 'अपने उत्तर जाँचें | Miraath Guide', description: 'इस्लामी विरासत हिस्से निकालने से पहले परिवार विवरण देखें।', robots: 'noindex, follow' },
  calculatorResults: { title: 'आपके विरासत गणना परिणाम | Miraath Guide', description: 'देखें कौन वारिस है, कौन रोका गया है और हिस्से क्या हैं।', robots: 'noindex, follow' },
  commonCases: { title: 'सामान्य इस्लामी विरासत मामले | Miraath Guide', description: 'पति-पत्नी, माता-पिता, बेटे, बेटियों और अन्य वारिसों से जुड़े सामान्य मामले देखें।' },
  learn: { title: 'इस्लामी विरासत और Ilm al-Faraid सीखें | Miraath Guide', description: 'कुरआनी हिस्से, पात्र वारिस, Hajb, Awl, Radd और Faraid के सिद्धांत सीखें।' },
  methodology: { title: 'इस्लामी विरासत गणना पद्धति | Miraath Guide', description: 'Miraath Guide की हनफ़ी कार्यप्रणाली, मान्यताओं और शैक्षिक सीमाओं को समझें।' },
  about: { title: 'Miraath Guide के बारे में | इस्लामी विरासत कैलकुलेटर', description: 'Faraid को स्पष्ट और शांत ढंग से समझाने वाले शैक्षिक कैलकुलेटर के बारे में जानें।' },
  glossary: { title: 'Faraid शब्दावली | Miraath Guide', description: 'Hajb, Kalalah, Awl, Radd और इस्लामी विरासत की अन्य प्रमुख अवधारणाएँ।' },
  inheritanceGuide: {
    title: 'मुफ़्त पारिवारिक विरासत स्टार्टर किट (अंग्रेज़ी PDF) | Miraath Guide',
    description:
      'Miraath Guide की मुफ़्त पारिवारिक विरासत वर्कबुक डाउनलोड करें: हनफ़ी उदाहरण, संपत्ति चेकलिस्ट और व्यावहारिक वर्कशीट, ताकि आप अगले कदम की तैयारी कर सकें। PDF अंग्रेज़ी में है।',
    ogImage: '/images/inheritance-guide/starter-kit-cover.jpg',
  },
  privacy: { title: 'गोपनीयता नीति | Miraath Guide', description: 'जानें Miraath Guide आपका डेटा कैसे संभालता है: कोई खाता नहीं और गणना ब्राउज़र में रहती है।', robots: 'noindex, follow' },
  disclaimer: { title: 'अस्वीकरण | Miraath Guide', description: 'Miraath Guide के परिणाम पर निर्भर करने से पहले महत्वपूर्ण सीमाएँ पढ़ें।', robots: 'noindex, follow' },
  notFound: { title: 'पृष्ठ नहीं मिला | Miraath Guide', description: 'आप जिस पृष्ठ को खोज रहे हैं वह मौजूद नहीं है।', robots: 'noindex, follow' },
  // Placeholders until translated: scripts/check-translations.mjs fails while these equal English.
  guides: EN_SEO.guides,
  guideNotFound: EN_SEO.guideNotFound,
  sources: EN_SEO.sources,
  contact: EN_SEO.contact,
};
