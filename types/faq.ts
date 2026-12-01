import type { BlocksContent } from '@strapi/blocks-react-renderer';

export interface FAQ {
  id: string;
  question: string;
  answer: BlocksContent;
  featured: boolean;
  displayOrder: number | null;
}
