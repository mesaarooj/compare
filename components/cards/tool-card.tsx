import Link from 'next/link';

import { ArrowUpRight } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { getIcon } from '@/lib/utils/icons';
import type { Tool } from '@/types/tool';

export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = getIcon(tool.icon);

  return (
    <Card id={tool.slug} className="h-full scroll-mt-24 rounded-[1.75rem]">
      <CardContent className="flex h-full flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
            <Icon className="h-6 w-6" />
          </div>
          {tool.featured ? <Badge>Featured</Badge> : <Badge variant="outline">Tool</Badge>}
        </div>
        <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950">{tool.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{tool.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Badge variant="neutral">{tool.estimatedTime}</Badge>
          <Badge variant="outline">{tool.outcome}</Badge>
        </div>
        <div className="mt-auto border-t border-slate-200 pt-5">
          <Link href={tool.path} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
            Open tool scaffold
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
