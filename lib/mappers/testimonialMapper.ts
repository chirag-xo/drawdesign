import type { StrapiTestimonial } from '@/types/strapi';
import type { Testimonial } from '@/types/testimonial';
import { mapProjectToProject } from './projectMapper';

export function mapTestimonialToTestimonial(t: StrapiTestimonial): Testimonial {
  return {
    id: t.id.toString(),
    name: t.Name,
    quote: t.Quote,
    company: t.Company,
    role: t.Role,
    featured: t.Featured ?? true,
    displayOrder: t.DisplayOrder,
    project: t.project ? mapProjectToProject(t.project) : undefined,
  };
}

export function mapTestimonialsToTestimonials(testimonials: StrapiTestimonial[]): Testimonial[] {
  if (!Array.isArray(testimonials)) return [];
  return testimonials.map(mapTestimonialToTestimonial);
}
