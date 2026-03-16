import type { Metadata } from 'next';

import { notFound } from 'next/navigation';

import { EditorialDetailTemplate } from '@/components/templates/editorial-detail-template';
import { editorialService } from '@/lib/services/editorial.service';
import { buildMetadata } from '@/lib/utils/seo';

export async function generateStaticParams() {
  const reports = await editorialService.listReports({ page: 1, pageSize: 100 });
  return reports.items.map((report) => ({ slug: report.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const report = await editorialService.getReportBySlug(slug);

  if (!report) {
    return buildMetadata({ title: 'Report not found', description: 'This report could not be found.' }, '/reports');
  }

  return buildMetadata(report.seo, `/reports/${report.slug}`);
}

export default async function ReportDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const report = await editorialService.getReportBySlug(slug);

  if (!report) {
    notFound();
  }

  const related = await editorialService.getRelatedReports(report, 3);
  return <EditorialDetailTemplate item={report} related={related} />;
}
