export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Program extends CosmicObject {
  type: 'programs';
  metadata: {
    name?: string;
    icon?: string;
    short_description?: string;
    details?: string;
    featured_image?: CosmicImage;
  };
}

export type PageType = 'About' | 'Contact' | 'Standard';

export interface Page extends CosmicObject {
  type: 'pages';
  metadata: {
    page_title?: string;
    page_type?: PageType | string;
    hero_image?: CosmicImage;
    content?: string;
    contact_phone?: string;
    contact_email?: string;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    author_name?: string;
    role?: string;
    quote?: string;
    photo?: CosmicImage;
    featured?: boolean;
  };
}

export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    full_name?: string;
    title_role?: string;
    bio?: string;
    photo?: CosmicImage;
    display_order?: number;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}