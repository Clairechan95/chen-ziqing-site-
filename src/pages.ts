export const pages = ['top', 'research', 'teaching', 'experience', 'gallery'] as const;
export type Page = typeof pages[number];

// Existing bookmarks and the cards on the home page use section IDs.
const sections = new Map<string, Page>([
  ['publications', 'research'], ['projects', 'research'],
  ['alsic-2026', 'research'], ['jinan-2026', 'research'],
  ['practice', 'teaching'], ['awards', 'experience'], ['education', 'experience'],
]);

export function pageFor(anchor: string): Page {
  return pages.find(page => page === anchor) ?? sections.get(anchor) ?? 'top';
}
