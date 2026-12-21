/**
 * Values page copy, both locales (DESIGN.md section 9).
 *
 * The constitution's four values (luvita-docs strategy/constitution.md,
 * Values), worded for the site and approved line by line by the founder on
 * 2026-12-21. The two languages are written separately. The About page links
 * here; its own "How we work" block keeps only the purpose sentence.
 *
 * Wording rules the founder set (21 Dec): say each value positively (no
 * "lie" / "yalan", no "no product is flawless"); trust means a customer can
 * trust the product as they trust their own employee. The believers' share is
 * left out until its legal form is set (constitution, Actions arising).
 */
import type { Locale } from '../i18n';

export interface ValuesCopy {
  title: string;
  description: string;
  heading: string;
  lead: string;
  values: { name: string; text: string }[];
  /** The closing line back to the About page, split around the link. */
  back: { before: string; link: string; after: string };
}

export const valuesPage: Record<Locale, ValuesCopy> = {
  en: {
    title: 'Our values — Luvita',
    description: 'Trust, care, learning and belief: how Luvita makes and looks after its products.',
    heading: 'Our values',
    lead: 'Real problems, solved with a craftsman\u2019s care, including the parts nobody sees.',
    values: [
      {
        name: 'Trust',
        text: 'Trust comes first: you should be able to trust our products as you would trust one of your own employees. Nothing happens to you or your data that you did not knowingly agree to.',
      },
      {
        name: 'Care',
        text: 'Our standard is care, not perfection. We go to the cause of every problem and fix it for good, and we stand behind our products long after they ship.',
      },
      {
        name: 'Learning',
        text: 'We follow science and technology and ask of each new thing how it can solve a real problem. We keep what we learned and replace what we built.',
      },
      {
        name: 'Belief',
        text: 'We do work we believe in, and we look for the same belief in the people we work with.',
      },
    ],
    back: { before: 'More about Luvita on the ', link: 'About page', after: '.' },
  },
  tr: {
    title: 'Değerlerimiz — Luvita',
    description: 'Güven, özen, öğrenme ve inanç: Luvita ürünlerini nasıl geliştirip yaşatıyor.',
    heading: 'Değerlerimiz',
    lead: 'Gerçek sorunları bir zanaatkârın özeniyle çözeriz; kimsenin görmediği kısımlar da buna dahildir.',
    values: [
      {
        name: 'Güven',
        text: 'Önce güven gelir: ürünlerimize, kendi çalışanınıza güvendiğiniz gibi güvenebilmelisiniz. Size ve verinize, bilerek onay vermediğiniz hiçbir şey olmaz.',
      },
      {
        name: 'Özen',
        text: 'Standardımız özen, mükemmeliyetçilik değil. Her sorunun kaynağına iner, kalıcı biçimde çözeriz; ürünlerimizin yayınlandıktan sonra da arkasında dururuz.',
      },
      {
        name: 'Öğrenme',
        text: 'Bilimi ve teknolojiyi izler, her yenilikte gerçek bir sorunu nasıl çözebileceğini sorarız. Öğrendiğimizi saklar, yaptığımızı daha iyisiyle değiştiririz.',
      },
      {
        name: 'İnanç',
        text: 'İnandığımız işi yaparız; birlikte çalışacağımız insanlarda da önce bu inancı ararız.',
      },
    ],
    back: { before: 'Luvita\u2019yı daha yakından tanımak için ', link: 'Hakkında', after: ' sayfasına bakın.' },
  },
};
