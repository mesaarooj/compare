import type { Metadata } from 'next';

import { AISearchPage } from './search-client';

export const metadata: Metadata = {
  title: 'AI Search',
  description: 'Search and compare financial products, insurance, mobiles, laptops and more using AI.',
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  return <AISearchPage initialQuery={params.q ?? ''} />;
}
