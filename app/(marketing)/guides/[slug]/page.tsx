import type { Metadata } from 'next';

import { notFound } from 'next/navigation';

import { EditorialDetailTemplate } from '@/components/templates/editorial-detail-template';
import { editorialService } from '@/lib/services/editorial.service';
import { buildMetadata } from '@/lib/utils/seo';

export async function generateStaticParams() {
  const guides = await editorialService.listGuides({ page: 1, pageSize: 100 });
  return guides.items.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = await editorialService.getGuideBySlug(slug);

  if (!guide) {
    return buildMetadata({ title: 'Guide not found', description: 'This guide could not be found.' }, '/guides');
  }

  return buildMetadata(guide.seo, `/guides/${guide.slug}`);
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = await editorialService.getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const related = await editorialService.getRelatedGuides(guide, 3);
  return <EditorialDetailTemplate item={guide} related={related} />;
}
