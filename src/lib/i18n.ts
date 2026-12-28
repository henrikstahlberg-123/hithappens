export type Lang = 'sv' | 'en';

/** Inline translation: T('Lägg i varukorg', 'Add to cart'). */
export const tr = (lang: Lang) => (sv: string, en: string) => (lang === 'en' ? en : sv);

// Category keys are Swedish ids in the content; English pages get their own slugs.
const CATEGORY_EN: Record<string, string> = { pukstockar: 'timpani-mallets', cymbalstockar: 'cymbal-mallets', ovrigt: 'other' };
export const categorySlug = (lang: Lang, key: string) => (lang === 'en' ? CATEGORY_EN[key] ?? key : key);

export const paths = {
  home: (l: Lang) => (l === 'en' ? '/en/' : '/'),
  products: (l: Lang) => (l === 'en' ? '/en/products/' : '/kollektioner/'),
  category: (l: Lang, key: string) => `${paths.products(l)}${categorySlug(l, key)}/`,
  modelBase: (l: Lang) => (l === 'en' ? '/en/model/' : '/modell/'),
  model: (l: Lang, slug: string) => `${paths.modelBase(l)}${slug}/`,
  craft: (l: Lang) => (l === 'en' ? '/en/craft/' : '/tillverkningen/'),
  merch: (l: Lang) => (l === 'en' ? '/en/merch/' : '/merch/'),
  rehab: (l: Lang) => (l === 'en' ? '/en/rehab/' : '/rehab/'),
  contact: (l: Lang) => (l === 'en' ? '/en/contact/' : '/kontakt/'),
  artists: (l: Lang) => (l === 'en' ? '/en/artists/' : '/artister/'),
};
export const other = (l: Lang): Lang => (l === 'en' ? 'sv' : 'en');

/** Content written as nameSv / nameEn pairs; English falls back to Swedish. */
export function loc(lang: Lang, obj: Record<string, any>, base: string): string {
  return (lang === 'en' && obj[`${base}En`]) || obj[`${base}Sv`] || '';
}
/** Fields with an optional English twin, e.g. heading / headingEn. */
export function locPlain(lang: Lang, obj: Record<string, any>, field: string): string {
  return (lang === 'en' && obj[`${field}En`]) || obj[field] || '';
}

const MATERIAL_EN: Record<string, string> = { Bambu: 'Bamboo', 'Björk': 'Birch', 'Svensk ek': 'Swedish oak', Ek: 'Oak', 'Valnöt': 'Walnut' };
export const material = (lang: Lang, v: string) => (lang === 'en' ? MATERIAL_EN[v] ?? v : v);
/** "37,5 cm" reads "37.5 cm" in English. */
export const measure = (lang: Lang, v: string) => (lang === 'en' ? v.replace(/(\d),(\d)/g, '$1.$2') : v);
export const numberLocale = (lang: Lang) => (lang === 'en' ? 'en-GB' : 'sv-SE');
export const sek = (lang: Lang, n: number) => `${n.toLocaleString(numberLocale(lang))} SEK`;

/** Split a heading around its accent word so only that word is highlighted. */
export function withAccent(text: string, accent: string) {
  const i = accent ? text.toLowerCase().indexOf(accent.toLowerCase()) : -1;
  if (i === -1) return [{ t: text, hl: false }];
  return [
    { t: text.slice(0, i), hl: false },
    { t: text.slice(i, i + accent.length), hl: true },
    { t: text.slice(i + accent.length), hl: false },
  ].filter(p => p.t.length);
}
