/**
 * Media Item Mapper
 *
 * Responsibility: Transform raw Strapi API responses into frontend MediaItem shapes.
 */

import type { StrapiMediaItem } from '@/types/strapi';
import type { MediaItem } from '@/types/media';
import { getImageUrl } from './blogMapper';

export function mapMediaItemToMediaItem(item: StrapiMediaItem): MediaItem {
  return {
    id: item.documentId || item.id.toString(),
    title: item.Title || '',
    source: item.Source || '',
    date: item.Date || '',
    link: item.Link || '#',
    image: getImageUrl(item.Image),
    isFeatured: item.IsFeatured ?? false,
    displayOrder: item.DisplayOrder ?? 0,
  };
}

export function mapMediaItemsToMediaItems(items: StrapiMediaItem[]): MediaItem[] {
  if (!Array.isArray(items)) return [];
  return items.map(mapMediaItemToMediaItem);
}
