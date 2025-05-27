
export interface SchemaData {
  "@type": string;
  [key: string]: any;
}

export interface LocalBusinessData extends SchemaData {
  "@type": "LocalBusiness";
  name: string;
  description?: string;
  url?: string;
  address?: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo?: {
    "@type": "GeoCoordinates";
    latitude: string;
    longitude: string;
  };
  telephone?: string;
  email?: string;
  priceRange?: string;
  openingHours?: string | string[];
  hasMap?: string;
  hasOfferCatalog?: {
    "@type": "OfferCatalog";
    name: string;
    itemListElement: any[];
  };
}

export interface ContactPageData extends SchemaData {
  "@type": "ContactPage";
  name: string;
  description?: string;
  url?: string;
  mainEntity?: {
    "@type": "LocalBusiness";
    name: string;
    telephone?: string;
    email?: string;
  };
}

export interface PersonData extends SchemaData {
  "@type": "Person";
  name: string;
  jobTitle?: string;
  description?: string;
  image?: string;
  url?: string;
  sameAs?: string[];
  worksFor?: {
    "@type": "Organization";
    name: string;
    url?: string;
  };
  address?: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  telephone?: string;
  email?: string;
  hasCredential?: string[];
  knowsAbout?: string[];
  alumniOf?: {
    "@type": "EducationalOrganization";
    name: string;
  };
}

export interface ServiceData extends SchemaData {
  "@type": "Service";
  name: string;
  description?: string;
  provider?: {
    "@type": "Person";
    name: string;
    jobTitle?: string;
  };
  areaServed?: string;
  availableChannel?: {
    "@type": "ServiceChannel";
    serviceType: string;
  };
}

export interface FAQData extends SchemaData {
  "@type": "FAQPage";
  mainEntity: Array<{
    "@type": "Question";
    name: string;
    acceptedAnswer: {
      "@type": "Answer";
      text: string;
    };
  }>;
}

export interface ArticleData extends SchemaData {
  "@type": "Article";
  headline: string;
  description?: string;
  image?: string;
  author?: {
    "@type": "Person";
    name: string;
    url?: string;
    image?: string;
    bio?: string;
  };
  publisher?: {
    "@type": "Organization";
    name: string;
    logo?: {
      "@type": "ImageObject";
      url: string;
    };
  };
  datePublished?: string;
  dateModified?: string;
}

export interface BlogPostData extends SchemaData {
  "@type": "BlogPosting";
  headline: string;
  description?: string;
  image?: string;
  author?: {
    "@type": "Person";
    name: string;
    url?: string;
    image?: string;
    bio?: string;
  };
  publisher?: {
    "@type": "Organization";
    name: string;
    logo?: {
      "@type": "ImageObject";
      url: string;
    };
  };
  datePublished?: string;
  dateModified?: string;
  mainEntityOfPage?: string;
  wordCount?: number;
  keywords?: string[];
}

// Separate interface for blog post data structure (not schema) - used for sample data
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  date: string;
  author: {
    name: string;
    image: string;
    bio?: string;
  };
  category: string;
  tags: string[];
  image: string;
  readingTime?: string;
  viewCount?: number;
  likeCount?: number;
  commentCount?: number;
  isFeatured?: boolean;
}

export interface WebSiteData extends SchemaData {
  "@type": "WebSite";
  name: string;
  url: string;
  description?: string;
  potentialAction?: {
    "@type": "SearchAction";
    target: string;
    query: string;
  };
}

export interface TherapistProfileData extends PersonData {
  "@type": "Person";
  name: string;
  description: string;
  image: string;
  jobTitle: string;
  worksFor: {
    "@type": "Organization";
    name: string;
    url: string;
  };
  knowsAbout: string[];
  hasCredential: string[];
  url: string;
  telephone: string;
  email: string;
}

export interface ReviewData extends SchemaData {
  "@type": "Review";
  author: {
    "@type": "Person";
    name: string;
  };
  reviewRating: {
    "@type": "Rating";
    ratingValue: number;
    bestRating?: number;
  };
  reviewBody: string;
  datePublished: string;
}

export interface RatingData extends SchemaData {
  "@type": "Rating";
  ratingValue: number;
  bestRating?: number;
  worstRating?: number;
}

export interface PersonReferenceData extends SchemaData {
  "@type": "Person";
  name: string;
  url?: string;
  image?: string;
  bio?: string;
}

export interface OrganizationData extends SchemaData {
  "@type": "Organization";
  name: string;
  url?: string;
  logo?: string;
  description?: string;
  address?: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  contactPoint?: {
    "@type": "ContactPoint";
    telephone: string;
    contactType: string;
    email?: string;
  };
}

export interface BreadcrumbData extends SchemaData {
  "@type": "BreadcrumbList";
  itemListElement: Array<{
    "@type": "ListItem";
    position: number;
    name: string;
    item?: string;
  }>;
}

export interface EventData extends SchemaData {
  "@type": "Event";
  name: string;
  startDate: string;
  endDate?: string;
  location?: {
    "@type": "Place";
    name: string;
    address?: {
      "@type": "PostalAddress";
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
      addressCountry: string;
    };
  };
  description?: string;
  organizer?: {
    "@type": "Organization";
    name: string;
  };
}
