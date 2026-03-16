import type { Metadata } from 'next';

import { siteConfig } from '@/lib/utils/site';
import type { SeoMeta } from '@/types/common';

export function buildMetadata(meta: SeoMeta, pathname = '/') : Metadata {
  const url = `${siteConfig.url}${pathname}`;

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: siteConfig.name,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
  };
}
