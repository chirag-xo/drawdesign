import HeroSection from '@/components/home/HeroSection';
import DesignPhilosophy from '@/components/home/DesignPhilosophy';
import SelectedWorks from '@/components/home/SelectedWorks';
import ProcessTimeline from '@/components/home/ProcessTimeline';
import FeaturedProjectsCarousel from '@/components/home/FeaturedProjectsCarousel';
import Testimonials from '@/components/home/Testimonials';
import Moodboard from '@/components/home/Moodboard';
import FaqSection from '@/components/home/FaqSection';
import { getSelectedProjects, getFeaturedProjects, getTestimonials, getFAQs } from '@/lib/strapi';
import { mapProjectsToProjects } from '@/lib/mappers/projectMapper';
import { mapTestimonialsToTestimonials } from '@/lib/mappers/testimonialMapper';
import { mapFAQsToFAQs } from '@/lib/mappers/faqMapper';
import { fallbackProjects } from '@/data/fallback-projects';

export default async function HomePage() {
  let selectedProjects = fallbackProjects.filter((p) => p.selected);
  let featuredProjects = fallbackProjects.filter((p) => p.featured);

  try {
    const selectedResponse = await getSelectedProjects();
    if (selectedResponse?.data && selectedResponse.data.length > 0) {
      selectedProjects = mapProjectsToProjects(selectedResponse.data);
    }
  } catch (error) {
    console.warn('Using fallback for Selected Projects:', error);
  }

  try {
    const featuredResponse = await getFeaturedProjects();
    if (featuredResponse?.data && featuredResponse.data.length > 0) {
      featuredProjects = mapProjectsToProjects(featuredResponse.data);
    }
  } catch (error) {
    console.warn('Using fallback for Featured Projects:', error);
  }

  let featuredTestimonials: any[] = [];
  try {
    const testimonialsResponse = await getTestimonials();
    const allTestimonials = mapTestimonialsToTestimonials(testimonialsResponse.data || []);
    featuredTestimonials = allTestimonials
      .filter((t) => t.featured === true)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  } catch (error) {
    console.warn('Using fallback for Testimonials:', error);
  }

  let featuredFaqs: any[] = [];
  try {
    const faqsResponse = await getFAQs();
    const allFaqs = mapFAQsToFAQs(faqsResponse.data || []);
    featuredFaqs = allFaqs
      .filter((f) => f.featured === true)
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
  } catch (error) {
    console.warn('Using fallback for FAQs:', error);
  }

  return (
    <>
      <HeroSection />
      <DesignPhilosophy />
      <SelectedWorks projects={selectedProjects} />
      <ProcessTimeline />
      <FeaturedProjectsCarousel projects={featuredProjects} />
      <Testimonials testimonials={featuredTestimonials} />
      <Moodboard />
      <FaqSection faqs={featuredFaqs} />
    </>
  );
}



