import type { Metadata } from 'next';

import { notFound } from 'next/navigation';

import { EditorialDetailTemplate } from '@/components/templates/editorial-detail-template';
import { editorialService } from '@/lib/services/editorial.service';
import { buildMetadata } from '@/lib/utils/seo';

export async function generateStaticParams() {
  const news = await editorialService.listNews({ page: 1, pageSize: 100 });
  return news.items.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await editorialService.getNewsBySlug(slug);

  if (!article) {
    return buildMetadata({ title: 'News not found', description: 'This article could not be found.' }, '/news');
  }

  return buildMetadata(article.seo, `/news/${article.slug}`);
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await editorialService.getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = await editorialService.getRelatedNews(article, 3);
  return <EditorialDetailTemplate item={article} related={related} />;
}
