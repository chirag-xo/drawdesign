import type { Metadata } from 'next';
import SeoHero from '@/components/seo-landing/SeoHero';
import ImpactSection from '@/components/about/ImpactSection';
import OurJourney from '@/components/about/OurJourney';
import ProcessTimeline from '@/components/home/ProcessTimeline';
import ServicesCarousel from '@/components/seo-landing/ServicesCarousel';
import SelectedWorks from '@/components/home/SelectedWorks';
import LandingFounder from '@/components/seo-landing/LandingFounder';
import LandingPress from '@/components/seo-landing/LandingPress';
import Testimonials from '@/components/home/Testimonials';
import RecentJournal from '@/components/seo-landing/RecentJournal';
import FaqSection from '@/components/home/FaqSection';
import SeoFooterCTA from '@/components/seo-landing/SeoFooterCTA';
import { getSelectedProjects, getTestimonials, getBlogs, getFAQs, getMediaItems } from '@/lib/strapi';
import { mapProjectsToProjects } from '@/lib/mappers/projectMapper';
import { mapTestimonialsToTestimonials } from '@/lib/mappers/testimonialMapper';
import { mapBlogsToJournalPosts } from '@/lib/mappers/blogMapper';
import { mapFAQsToFAQs } from '@/lib/mappers/faqMapper';
import { mapMediaItemsToMediaItems } from '@/lib/mappers/mediaMapper';

export const metadata: Metadata = {
  title: 'Interior Designer in Mumbai | DRAW Studio',
  description:
    'DRAW Studio is a leading interior design and architecture studio based in Mumbai. We design residential, commercial, and hospitality spaces with precision and intention.',
  keywords:
    'interior designer Mumbai, architecture studio Mumbai, luxury interior design India, residential interior design, commercial interior designer',
  openGraph: {
    title: 'Interior Designer in Mumbai | DRAW Studio',
    description:
      'Precision-crafted interiors and architecture by DRAW Studio, Mumbai. Rooted in proportion, light, and material.',
    type: 'website',
  },
  alternates: {
    canonical: '/landing-page',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function LandingPage() {
  const selectedResponse = await getSelectedProjects();
  const selectedProjects = mapProjectsToProjects(selectedResponse.data || []);

  const testimonialsResponse = await getTestimonials();
  const allTestimonials = mapTestimonialsToTestimonials(testimonialsResponse.data || []);
  const featuredTestimonials = allTestimonials
    .filter((t) => t.featured === true)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const blogsResponse = await getBlogs();
  const allBlogs = mapBlogsToJournalPosts(blogsResponse.data || []);
  const recentBlogs = allBlogs
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const faqsResponse = await getFAQs();
  const allFaqs = mapFAQsToFAQs(faqsResponse.data || []);
  const featuredFaqs = allFaqs
    .filter((f) => f.featured === true)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

  let pressItems: any[] | undefined = undefined;
  try {
    const mediaResponse = await getMediaItems();
    if (mediaResponse?.data && mediaResponse.data.length > 0) {
      const allMedia = mapMediaItemsToMediaItems(mediaResponse.data);
      pressItems = allMedia.map((m) => ({
        publication: m.source,
        date: m.date,
        title: m.title,
        link: m.link,
      }));
    }
  } catch (err) {
    console.warn('Using fallback for LandingPress:', err);
  }

  return (
    <>
      {/* JSON-LD Schema for SEO / AEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'InteriorDesigner',
            name: 'DRAW Studio',
            description:
              'DRAW Studio is a Mumbai-based architecture and interior design studio creating calm, precisely structured spaces.',
            url: 'https://drawstudio.in/landing-page',
            areaServed: 'Mumbai, India',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Mumbai',
              addressCountry: 'IN',
            },
            knowsAbout: [
              'Interior Design',
              'Architecture',
              'Residential Design',
              'Commercial Design',
              'Hospitality Design',
            ],
          }),
        }}
      />

      <>
        {/* Section 1 — Hero: 55% image / 45% form */}
        <SeoHero />

        {/* Section 2 — Numbers Behind the Practice (same as About page) */}
        <ImpactSection />

        {/* Section 3 — Our Journey (same as About page) */}
        <OurJourney />

        {/* Section 4 — Our Process (same as Homepage) */}
        <ProcessTimeline />

        {/* Section 5 — Our Services (Carousel) */}
        <ServicesCarousel />

        {/* Section 6 — Featured Projects (SelectedWorks with custom heading) */}
        <SelectedWorks heading="Featured Projects" projects={selectedProjects} />

        {/* Section 7 — Founder */}
        <LandingFounder />

        {/* Section 8 — Press & Articles */}
        <LandingPress items={pressItems} />

        {/* Section 9 — Testimonials */}
        <Testimonials testimonials={featuredTestimonials} />

        {/* Section 10 — Blog/Journal (top 3) */}
        <RecentJournal posts={recentBlogs} />

        {/* Section 11 — FAQ (high AEO value) */}
        <FaqSection faqs={featuredFaqs} />

        {/* Section 12 — Final CTA */}
        <SeoFooterCTA />
      </>
    </>
  );
}
