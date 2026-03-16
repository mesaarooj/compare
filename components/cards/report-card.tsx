import Link from 'next/link';

import { ArrowUpRight, FileText } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { formatDate } from '@/lib/utils/format';
import type { Report } from '@/types/editorial';

export function ReportCard({ report }: { report: Report }) {
  return (
    <Card className="h-full rounded-[1.75rem]">
      <CardContent className="flex h-full flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <Badge>{report.reportType}</Badge>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <FileText className="h-4 w-4" />
            {report.readTime}
          </div>
        </div>
        <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950">{report.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{report.excerpt}</p>
        <ul className="mt-5 space-y-2 text-sm text-slate-600">
          {report.keyFindings.slice(0, 2).map((finding) => (
            <li key={finding} className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
              <span>{finding}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto border-t border-slate-200 pt-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
              {report.author} · {formatDate(report.publishedAt)}
            </p>
            <Link href={`/reports/${report.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
              Read report
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
