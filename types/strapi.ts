/**
 * Raw Strapi v5 API response types.
 *
 * These types mirror the exact shape returned by the Strapi REST API.
 * They are intentionally kept separate from frontend UI types.
 *
 * Source of truth:
 *   - Strapi schema: src/api/blog/content-types/blog/schema.json
 *   - Live API response verified: GET /api/blogs?populate=* (Phase 2)
 *
 * Transformation from these types → JournalPost is handled in:
 *   lib/mappers/blogMapper.ts
 */

// ---------------------------------------------------------------------------
// Generic Strapi v5 wrappers
// ---------------------------------------------------------------------------

/**
 * Standard Strapi v5 collection response wrapper.
 * Note: Strapi v5 returns fields flat on the object (no `attributes` nesting).
 */
export interface StrapiCollectionResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

/**
 * Standard Strapi v5 single entry response wrapper.
 */
export interface StrapiSingleResponse<T> {
  data: T;
  meta: Record<string, never>;
}

// ---------------------------------------------------------------------------
// Strapi Media (uploaded files / images)
// ---------------------------------------------------------------------------

export interface StrapiMediaFormats {
  thumbnail?: StrapiMediaFormat;
  small?: StrapiMediaFormat;
  medium?: StrapiMediaFormat;
  large?: StrapiMediaFormat;
}

export interface StrapiMediaFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  path: string | null;
  width: number;
  height: number;
  size: number;
  sizeInBytes: number;
  url: string;
}

export interface StrapiMedia {
  id: number;
  documentId: string;
  url: string;
  alternativeText: string | null;
  width: number;
  height: number;
  formats: StrapiMediaFormats | null;
  mime: string;
  size: number;
  name: string;
}

// ---------------------------------------------------------------------------
// Category content type
// Confirmed schema: Name (string), slug (uid)
// ---------------------------------------------------------------------------

export interface StrapiCategory {
  id: number;
  documentId: string;
  Name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

// ---------------------------------------------------------------------------
// Blog content type
// Confirmed schema fields:
//   Title (string), Slug (uid), featuredImage (media), Excerpt (text),
//   Content (blocks), category (relation → Category), seoTitle (string),
//   seoDescription (text), publishedDate (date), featured (boolean),
//   readingTime (integer)
// ---------------------------------------------------------------------------

export interface StrapiBlog {
  id: number;
  documentId: string;

  /** PascalCase — matches Strapi schema exactly */
  Title: string;
  Slug: string;
  Excerpt: string;

  /**
   * Strapi Blocks (Rich Text) field.
   * Returns a JSON array, NOT a markdown string.
   * Type is `unknown[]` until @strapi/blocks-react-renderer is installed in Phase 4.
   */
  Content: unknown[];

  /** ISO date string e.g. "2024-03-12" — custom required field */
  publishedDate: string;

  featured: boolean | null;

  /** Integer — number of minutes. Optional field. */
  readingTime: number | null;

  /** Populated relation — present when ?populate=* is used */
  featuredImage: StrapiMedia | null;

  /** Populated relation — present when ?populate=* is used */
  category: StrapiCategory | null;

  seoTitle: string | null;
  seoDescription: string | null;

  /** Strapi system fields */
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

// ---------------------------------------------------------------------------
// Project Category content type
// Confirmed schema: Name (string), slug (uid), Order (integer)
// ---------------------------------------------------------------------------
export interface StrapiProjectCategory {
  id: number;
  documentId: string;
  Name: string;
  slug: string;
  Order: number | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

// ---------------------------------------------------------------------------
// Project content type
// Confirmed schema fields:
//   Title (string), slug (uid), Description (blocks), CompletionYear (integer),
//   Location (string), Area (string), HeroImage (media), CoverImage (media),
//   Gallery (media multiple), ShowInFeaturedProject (boolean), FeaturedOrder (integer),
//   ShowInSelectedWork (boolean), SelectedOrder (integer), seoTitle (string),
//   seoDesc (text), ogImage (media), categories (relation)
// ---------------------------------------------------------------------------
export interface StrapiProject {
  id: number;
  documentId: string;
  Title: string;
  slug: string;
  Description: unknown[];
  CompletionYear: string | number;
  Location: string;
  Area: string;
  HeroImage: StrapiMedia | null;
  CoverImage: StrapiMedia | null;
  Gallery: StrapiMedia[] | null;
  ShowInFeaturedProject: boolean;
  FeaturedOrder: number;
  ShowInSelectedWork: boolean;
  SelectedOrder: number;
  seoTitle: string | null;
  seoDesc: string | null;
  ogImage: StrapiMedia | null;
  categories: StrapiProjectCategory[] | null;
  DisplayOrder: number | null;
  Challenge: unknown[];
  Solution: unknown[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

// ---------------------------------------------------------------------------
// Testimonial content type
// Confirmed schema fields:
//   Name (string), Quote (long text), Company (string), Role (string),
//   Featured (boolean), DisplayOrder (number), Project (relation -> Project)
// ---------------------------------------------------------------------------
export interface StrapiTestimonial {
  id: number;
  documentId: string;
  Name: string;
  Quote: string;
  Company: string;
  Role: string;
  Featured?: boolean;
  DisplayOrder: number;
  project: StrapiProject | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

// ---------------------------------------------------------------------------
// FAQ content type
// Confirmed schema fields:
//   Question (string), Answer (blocks), Featured (boolean), DisplayOrder (number)
// ---------------------------------------------------------------------------
export interface StrapiFAQ {
  id: number;
  documentId: string;
  Question: string;
  Answer: unknown[];
  Featured?: boolean;
  DisplayOrder: number | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

// ---------------------------------------------------------------------------
// Team Member content type
// Confirmed schema fields:
//   Name (string), Role (string), Image/Picture (media), DisplayOrder (number),
//   Tagline (string)
// ---------------------------------------------------------------------------
export interface StrapiTeamMember {
  id: number;
  documentId: string;
  Name: string;
  Role: string;
  Image?: StrapiMedia | null;
  Picture?: StrapiMedia | null;
  DisplayOrder?: number | null;
  Tagline?: string | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

// ---------------------------------------------------------------------------
// Media Item content type
// Confirmed schema fields:
//   Title (string), Source (string), Date (string), Link (string),
//   Image (media), IsFeatured (boolean), DisplayOrder (integer)
// ---------------------------------------------------------------------------
export interface StrapiMediaItem {
  id: number;
  documentId: string;
  Title: string;
  Source: string;
  Date?: string | null;
  Link?: string | null;
  Image?: StrapiMedia | null;
  IsFeatured?: boolean | null;
  DisplayOrder?: number | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}
