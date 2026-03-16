import type { ActionLink, FaqItem, StatItem } from '@/types/common';

export interface TrustPoint {
  title: string;
  description: string;
  icon: string;
}

export interface HomeContent {
  hero: {
    label: string;
    title: string;
    description: string;
    searchPlaceholder: string;
    primaryAction: ActionLink;
    secondaryAction: ActionLink;
  };
  stats: StatItem[];
  trustPoints: TrustPoint[];
  sections: {
    categoriesTitle: string;
    categoriesDescription: string;
    featuredTitle: string;
    featuredDescription: string;
    awardsTitle: string;
    awardsDescription: string;
    editorialTitle: string;
    editorialDescription: string;
    toolsTitle: string;
    toolsDescription: string;
  };
  cta: {
    title: string;
    description: string;
    primaryAction: ActionLink;
    secondaryAction: ActionLink;
  };
}

export interface ListingPageContent {
  label: string;
  title: string;
  description: string;
  emptyTitle: string;
  emptyDescription: string;
}

export interface Principle {
  title: string;
  description: string;
  icon: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface AboutContent {
  label: string;
  title: string;
  description: string;
  stats: StatItem[];
  principles: Principle[];
  milestones: Milestone[];
  cta: {
    title: string;
    description: string;
    primaryAction: ActionLink;
    secondaryAction: ActionLink;
  };
}

export interface ContactMethod {
  title: string;
  detail: string;
  description: string;
  icon: string;
}

export interface ContactContent {
  label: string;
  title: string;
  description: string;
  methods: ContactMethod[];
  faqs: FaqItem[];
  cta: {
    title: string;
    description: string;
    primaryAction: ActionLink;
    secondaryAction: ActionLink;
  };
}

export interface DashboardContent {
  label: string;
  title: string;
  description: string;
  todo: string[];
  cta: {
    title: string;
    description: string;
    primaryAction: ActionLink;
    secondaryAction: ActionLink;
  };
}

export interface SiteContent {
  home: HomeContent;
  listingPages: {
    guides: ListingPageContent;
    news: ListingPageContent;
    reports: ListingPageContent;
    tools: ListingPageContent;
    awards: ListingPageContent;
  };
  about: AboutContent;
  contact: ContactContent;
  dashboard: DashboardContent;
}
