import type { BlocksContent } from '@strapi/blocks-react-renderer';

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  location: string;
  year: string;
  img: string; // Mapped from CoverImage URL
  heroImg: string; // Mapped from HeroImage URL
  category: string; // Primary category Name (e.g., 'Residential')
  categories: string[]; // List of all category Names
  area: string;
  description: BlocksContent;
  challenge: BlocksContent;
  solution: BlocksContent;
  gallery: string[];
  featured: boolean;
  featuredOrder?: number;
  selected: boolean;
  selectedOrder?: number;
  seoTitle?: string;
  seoDesc?: string;
  ogImage?: string;
}
