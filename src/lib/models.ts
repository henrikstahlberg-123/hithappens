import { getCollection } from 'astro:content';
import { loc, material, measure, type Lang } from './i18n';

export const HARDNESS = ['Super soft', 'Soft', 'Medium', 'Hard', 'Wood'] as const;

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Every mallet model flattened with its series info, in series order, with texts in the given language. */
export async function getModels(categoryKey?: string, lang: Lang = 'sv') {
  const series = (await getCollection('series', s => !categoryKey || s.data.category === categoryKey))
    .sort((a, b) => a.data.category.localeCompare(b.data.category) || a.data.num.localeCompare(b.data.num));

  return series.flatMap(s => s.data.models.map(m => ({
    ...m,
    desc: loc(lang, m, 'desc'),
    length: measure(lang, m.length),
    material: material(lang, m.material),
    // the slug is an id shared by both languages, so it is always built from the Swedish name
    slug: `${slugify(s.data.nameSv)}-${slugify(m.name)}`,
    seriesName: loc(lang, s.data, 'name'),
    seriesColor: s.data.color,
    category: s.data.category,
  })));
}

export type Model = Awaited<ReturnType<typeof getModels>>[number];
