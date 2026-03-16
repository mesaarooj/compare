import type { Metadata } from 'next';

import { notFound } from 'next/navigation';

import { CategoryPageTemplate } from '@/components/templates/category-page-template';
import { categoryService } from '@/lib/services/category.service';
import { getBooleanParam, getFirstParam, getPageParam, type SearchParams } from '@/lib/utils/params';
import { buildMetadata } from '@/lib/utils/seo';

export async function generateStaticParams() {
  const categories = await categoryService.getAllCategories();
  return categories.map((category) => ({ categorySlug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categorySlug: string }>;
}): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = await categoryService.getCategoryBySlug(categorySlug);

  if (!category) {
    return buildMetadata({ title: 'Category not found', description: 'This category could not be found.' }, '/');
  }

  return buildMetadata(category.seo, `/${category.slug}`);
}

export default async function CategoryShortcutPage({
  params,
  searchParams,
}: {
  params: Promise<{ categorySlug: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { categorySlug } = await params;
  const query = await searchParams;
  const search = getFirstParam(query.search);
  const provider = getFirstParam(query.provider);
  const featuredOnly = getBooleanParam(query.featured);
  const page = getPageParam(query.page);

  const data = await categoryService.getCategoryPageData({
    slug: categorySlug,
    search,
    provider,
    featuredOnly,
    page,
  });

  if (!data) {
    notFound();
  }

  return (
    <CategoryPageTemplate
      category={data.category}
      products={data.products}
      providerOptions={data.providerOptions}
      featuredProducts={data.featuredProducts}
      guides={data.guides}
      news={data.news}
      tools={data.tools}
      filters={{
        search,
        provider,
        featured: featuredOnly ? 'true' : undefined,
      }}
      basePath={`/${categorySlug}`}
    />
  );
}
