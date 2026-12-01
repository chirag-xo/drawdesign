import type { Project } from './project';

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  company: string;
  role: string;
  featured: boolean;
  displayOrder: number;
  project?: Project;
}
