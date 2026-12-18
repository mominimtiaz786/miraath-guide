import { GUIDES } from './guides.data';
import { Guide } from './guide.model';

export function findGuide(slug: string | null): Guide | null {
  return GUIDES.find((guide) => guide.slug === slug) ?? null;
}
