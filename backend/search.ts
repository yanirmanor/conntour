import type { SearchResult, NasaImage } from '@conntour/shared';


export function scoreResults(query: string, images: NasaImage[]): SearchResult[] {
  const terms = query.toLowerCase().split(/\s+/);
  return images
    .map((img) => {
      const text = [img.title, img.description, ...img.keywords].join(' ').toLowerCase();
      const matchCount = terms.filter((t) => text.includes(t)).length;
      const score = terms.length ? matchCount / terms.length : 0;
      return { ...img, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}
