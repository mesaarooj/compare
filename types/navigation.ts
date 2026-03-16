export interface NavLink {
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface MegaMenuSection {
  title: string;
  links: NavLink[];
}

export interface MegaMenuGroup {
  title: string;
  href: string;
  blurb: string;
  sections: MegaMenuSection[];
  cta?: NavLink;
}

export interface NavigationData {
  topLinks: NavLink[];
  utilityLinks: NavLink[];
  megaMenuGroups: MegaMenuGroup[];
}

export interface FooterData {
  tagline: string;
  linkGroups: {
    title: string;
    links: NavLink[];
  }[];
  legalLinks: NavLink[];
  socialLinks: NavLink[];
  disclaimer: string;
}
