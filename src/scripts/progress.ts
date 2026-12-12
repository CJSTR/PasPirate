/**
 * Progression enregistrée uniquement dans le navigateur du visiteur (localStorage).
 * Aucune donnée ne quitte l'appareil. Si le stockage est indisponible
 * (navigation privée stricte, cookies bloqués…), le site fonctionne quand même,
 * la progression n'est simplement pas mémorisée.
 */
const KEY = 'paspirate:protections:v1';

function read(): Set<string> {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}

function write(done: Set<string>): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...done]));
  } catch {
    /* stockage indisponible : on ignore */
  }
}

export function isDone(slug: string): boolean {
  return read().has(slug);
}

export function markDone(slug: string): void {
  const done = read();
  done.add(slug);
  write(done);
}

export function unmark(slug: string): void {
  const done = read();
  done.delete(slug);
  write(done);
}

/**
 * Met à jour tous les éléments de progression présents sur la page :
 * - [data-progress-count]  : nombre de protections activées
 * - [data-progress-ascii]  : barre façon terminal « [███░░░] », total lu dans data-total
 * - [data-protection-item] : élément de liste, reçoit la classe `is-done`
 */
export function renderProgress(): void {
  const done = read();
  // On ne compte que les protections qui existent encore sur le site.
  const known = new Set(
    [...document.querySelectorAll<HTMLElement>('[data-known-slugs]')]
      .flatMap((el) => (el.dataset.knownSlugs ?? '').split(','))
      .filter(Boolean),
  );
  const count = known.size ? [...done].filter((s) => known.has(s)).length : done.size;

  document.querySelectorAll<HTMLElement>('[data-progress-count]').forEach((el) => {
    el.textContent = String(count);
  });
  document.querySelectorAll<HTMLElement>('[data-progress-ascii]').forEach((el) => {
    const total = Number(el.dataset.total) || 0;
    const filled = Math.min(total, count);
    const empty = document.createElement('span');
    empty.className = 'progress-ascii-empty';
    empty.textContent = '░'.repeat(total - filled);
    el.replaceChildren(`[${'█'.repeat(filled)}`, empty, ']');
  });
  document.querySelectorAll<HTMLElement>('[data-protection-item]').forEach((el) => {
    el.classList.toggle('is-done', done.has(el.dataset.protectionItem ?? ''));
  });
}
