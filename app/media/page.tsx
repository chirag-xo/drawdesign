import { getMediaItems } from '@/lib/strapi';
import { mapMediaItemsToMediaItems } from '@/lib/mappers/mediaMapper';
import { fallbackFeaturedPress, fallbackMediaMentions } from '@/data/fallback-media';
import MediaPageClient from '@/components/media/MediaPageClient';

export const metadata = {
  title: 'Media & Recognition — DRAW Studio',
  description: 'A curated record of our studio’s journey through global publications, features, and design awards.',
};

export default async function MediaPage() {
  let featuredPress = fallbackFeaturedPress;
  let mediaMentions = fallbackMediaMentions;

  try {
    const response = await getMediaItems();
    if (response?.data && response.data.length > 0) {
      const allItems = mapMediaItemsToMediaItems(response.data);
      const featured = allItems.filter((item) => item.isFeatured);
      const mentions = allItems.filter((item) => !item.isFeatured);

      if (featured.length > 0) {
        featuredPress = featured;
      }
      if (mentions.length > 0) {
        mediaMentions = mentions;
      }
    }
  } catch (error) {
    console.warn('Using fallback for media items:', error);
  }

  return (
    <MediaPageClient 
      featuredPress={featuredPress} 
      mediaMentions={mediaMentions} 
    />
  );
}
