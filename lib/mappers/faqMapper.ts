import type { StrapiFAQ } from '@/types/strapi';
import type { FAQ } from '@/types/faq';
import type { BlocksContent } from '@strapi/blocks-react-renderer';

export function mapFAQToFAQ(f: StrapiFAQ): FAQ {
  return {
    id: f.id.toString(),
    question: f.Question,
    answer: (f.Answer || []) as BlocksContent,
    featured: f.Featured ?? true,
    displayOrder: f.DisplayOrder,
  };
}

export function mapFAQsToFAQs(faqs: StrapiFAQ[]): FAQ[] {
  if (!Array.isArray(faqs)) return [];
  return faqs.map(mapFAQToFAQ);
}
