/**
 * Team Member Mapper
 *
 * Responsibility: Transform raw Strapi API responses into frontend SupportingMember shapes.
 */

import type { StrapiTeamMember } from '@/types/strapi';
import type { SupportingMember } from '@/data/supporting-team';
import { getImageUrl } from './blogMapper';

export function mapTeamMemberToMember(m: StrapiTeamMember): SupportingMember {
  const media = m.Image || m.Picture;
  return {
    id: m.documentId || m.id.toString(),
    name: m.Name,
    role: m.Role,
    tagline: m.Tagline || '',
    image: getImageUrl(media),
  };
}

export function mapTeamMembersToMembers(
  members: StrapiTeamMember[]
): SupportingMember[] {
  if (!Array.isArray(members)) return [];
  return members.map(mapTeamMemberToMember);
}
