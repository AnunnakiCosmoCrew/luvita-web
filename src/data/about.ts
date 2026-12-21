/**
 * About page copy, both locales (DESIGN.md section 9).
 *
 * The two languages are written separately: the Turkish is not a translation
 * of the English. The heading, the lead, the vision sentence and the two
 * founder sentences are the founder's wording of 2026-11-17 (LW-74).
 *
 * Product states and dates are never written here: the page reads them from
 * src/data/products.ts and src/data/releases.json, as the home page does, so
 * the two pages cannot disagree. Product links come from src/data/home.ts.
 *
 * Copy floors that bind this file:
 * - Umay is written as a product in development (see home.ts). When it ships,
 *   its sentence moves to the present tense with its `status`.
 * - Nesili names only the identifiers the live product card names
 *   (products.ts), and never states or implies that no personal data crosses a
 *   border or that the customer's KVKK Article 9 duties go away (BRAND.md).
 * - No sentence counts the products, says that we use the apps ourselves, or
 *   describes how Luvita builds (constitution, "How the sites speak about AI").
 * - The founder is named in two factual sentences, here and nowhere else on
 *   the site: no photo, no story, no employer names.
 */
import type { Locale } from '../i18n';

export interface AboutCopy {
  title: string;
  description: string;
  heading: string;
  lead: string;
  productsHeading: string;
  /** One sentence or two per product, by `key` in products.ts. */
  products: Record<'umay' | 'pelerin' | 'cosmocrew', string>;
  workHeading: string;
  workLead: string;
  work: string[];
  vision: string;
  companyHeading: string;
  /** The founder sentences, split around the linked name. */
  founder: { before: string; after: string };
  /** The closing line, split around the link to the contact page. */
  contact: { before: string; link: string; after: string };
}

export const FOUNDER_NAME = 'Mert Ertuğrul';
export const FOUNDER_URL = 'https://www.linkedin.com/in/merty-ertugrul/';

export const about: Record<Locale, AboutCopy> = {
  en: {
    title: 'About — Luvita',
    description:
      'Luvita turns new science and technology into tools people work with: Umay, Nesili and the CosmoCrew apps.',
    heading: 'We turn new science and technology into tools people work with.',
    lead: 'Luvita makes software products and keeps them running. Each one takes something that research or new technology has made possible and turns it into a tool a person or a company can use every day.',
    productsHeading: 'What we make',
    products: {
      umay: 'Umay is being built to answer customer service calls in natural Turkish and settle the caller\u2019s request in the same call. It will never pretend to be a person.',
      pelerin:
        'Nesili masks TC Kimlik numbers, IBANs, phone numbers and addresses in Turkish text before it reaches an AI model. The raw identifiers stay on your own computer.',
      cosmocrew:
        'Our apps for people working on themselves. SliceFocus builds on research into deep focus and LexiPower on spaced repetition; With Handlebars shows guitar chords and scales on the fretboard.',
    },
    workHeading: 'How we work',
    workLead:
      'We build for real problems, and we give the whole job the same care, including the parts nobody sees.',
    work: [
      'Trust comes first: our products tell the people who use them the truth, and every page says what state a product is really in.',
      'No product is flawless. We ship, say what is not right yet, and keep fixing it. When something we made is wrong, we find the cause and correct it.',
      'Each product is made, tested and kept running by the same workshop, long after the day it ships.',
    ],
    vision:
      'We will know it has worked when what we build is so much a part of people\u2019s days that they would miss it the morning it was gone.',
    companyHeading: 'The company',
    founder: {
      before: 'Luvita was founded in 2026 by ',
      after:
        '. Before that he worked for more than a decade in banking and finance, in Istanbul and London.',
    },
    contact: { before: 'To reach us, see the ', link: 'contact page', after: '.' },
  },
  tr: {
    title: 'Hakkında — Luvita',
    description:
      'Luvita, var olan teknolojiyle gerçek sorunları çözen ürünler geliştirir: Umay, Nesili ve CosmoCrew uygulamaları.',
    heading: 'Var olan teknolojiyle, gerçek sorunları çözen ürünler geliştiriyoruz.',
    lead: 'Luvita yazılım ürünleri geliştirir; yayınladıktan sonra da güncellemelerle ve bulut hizmetleriyle destekler. Her ürün, araştırmanın ya da yeni teknolojinin mümkün kıldığı bir şeyi, bir insanın ya da bir şirketin her gün kullanabileceği bir araca çevirir.',
    productsHeading: 'Ürünlerimiz',
    products: {
      umay: 'Umay, müşteri hizmetleri çağrılarını doğal bir Türkçeyle yanıtlamak ve arayanın işini aynı görüşmede sonuçlandırmak üzere geliştiriliyor. Kendini hiçbir zaman insan olarak tanıtmayacak.',
      pelerin:
        'Nesili, Türkçe metindeki TC Kimlik numaralarını, IBAN\u2019ları, telefon numaralarını ve adresleri, metin yapay zekâ modeline ulaşmadan önce maskeler. Ham kimlik bilgileri kendi bilgisayarınızda kalır.',
      cosmocrew:
        'Kendini geliştirmek isteyenler için uygulamalarımız. SliceFocus derin odaklanma, LexiPower aralıklı tekrar üzerine araştırmalara dayanır; With Handlebars gitar perdelerinde akorları ve gamları gösterir.',
    },
    workHeading: 'Nasıl çalışıyoruz',
    workLead:
      'Gerçek sorunlar için çalışırız ve işin tamamına aynı özeni gösteririz; kimsenin görmediği kısımlarına da.',
    work: [
      'Önce güven gelir: ürünlerimiz kullananlara doğruyu söyler; her ürünün bugün hangi aşamada olduğunu olduğu gibi yazarız.',
      'Kusursuz ürün yoktur. Yayınlarız, henüz iyi olmayanı söyleriz ve düzeltmeyi sürdürürüz. Yaptığımız bir şey yanlışsa nedenini bulur, düzeltiriz.',
      'Her ürünü biz geliştirir, biz dener, yayınlandıktan yıllar sonra da biz yaşatırız.',
    ],
    vision:
      'Bir ürünümüz yarın ortadan kalksa yokluğu aranıyorsa, işimizi yapmışız demektir.',
    companyHeading: 'Şirket',
    founder: {
      before: 'Luvita\u2019yı 2026\u2019da ',
      after:
        ' kurdu. Öncesinde on yılı aşkın süre İstanbul ve Londra\u2019da bankacılık ve finans sektöründe çalıştı.',
    },
    contact: { before: 'Bize ulaşmak için ', link: 'iletişim sayfasına', after: ' bakın.' },
  },
};
