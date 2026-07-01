import HeroSection from '@/components/home/HeroSection';
import DesignPhilosophy from '@/components/home/DesignPhilosophy';
import SelectedWorks from '@/components/home/SelectedWorks';
import ProcessTimeline from '@/components/home/ProcessTimeline';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import FeaturedProjectsCarousel from '@/components/home/FeaturedProjectsCarousel';
import Testimonials from '@/components/home/Testimonials';
import Moodboard from '@/components/home/Moodboard';
import FaqSection from '@/components/home/FaqSection';
import { getSelectedProjects, getFeaturedProjects } from '@/lib/strapi';
import { mapProjectsToProjects } from '@/lib/mappers/projectMapper';

export default async function HomePage() {
  const selectedResponse = await getSelectedProjects();
  const selectedProjects = mapProjectsToProjects(selectedResponse.data || []);

  const featuredResponse = await getFeaturedProjects();
  const featuredProjects = mapProjectsToProjects(featuredResponse.data || []);

  return (
    <>
      <HeroSection />
      <DesignPhilosophy />
      <SelectedWorks projects={selectedProjects} />
      <ProcessTimeline />
      <FeaturedProjects projects={featuredProjects} />
      <FeaturedProjectsCarousel projects={featuredProjects} />
      <Testimonials />
      <Moodboard />
      <FaqSection />
    </>
  );
}



