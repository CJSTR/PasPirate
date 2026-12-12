import { getCollection, type CollectionEntry } from 'astro:content';

export type Protection = CollectionEntry<'protections'>;

/** Toutes les protections, brouillons compris, dans l'ordre du parcours. */
export async function getAllProtections(): Promise<Protection[]> {
  const all = await getCollection('protections');
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Les protections publiées (qui ont une page). */
export async function getPublishedProtections(): Promise<Protection[]> {
  return (await getAllProtections()).filter((p) => !p.data.draft);
}

export function protectionUrl(p: Protection): string {
  return `/protections/${p.id}/`;
}

/** La protection publiée qui suit `current` dans le parcours, s'il y en a une. */
export function nextPublished(all: Protection[], current: Protection): Protection | undefined {
  return all.find((p) => !p.data.draft && p.data.order > current.data.order);
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}
