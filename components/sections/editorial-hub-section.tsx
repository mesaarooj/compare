import { GuideCard } from '@/components/cards/guide-card';
import { NewsCard } from '@/components/cards/news-card';
import { ReportCard } from '@/components/cards/report-card';
import { ToolCard } from '@/components/cards/tool-card';
import { SectionHeading } from '@/components/shared/section-heading';
import type { Guide, NewsArticle, Report } from '@/types/editorial';
import type { Tool } from '@/types/tool';

export function EditorialHubSection({
  title,
  description,
  guides,
  news,
  reports,
  tools,
}: {
  title: string;
  description: string;
  guides: Guide[];
  news: NewsArticle[];
  reports: Report[];
  tools: Tool[];
}) {
  return (
    <section className="container-page pb-20">
      <SectionHeading
        label="Editorial"
        title={title}
        description={description}
        action={{ label: 'Open guide library', href: '/guides' }}
      />
      <div className="grid gap-10">
        <div>
          <h3 className="mb-5 text-xl font-semibold text-slate-950">Featured guides</h3>
          <div className="grid gap-5 lg:grid-cols-3">
            {guides.map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
        </div>

        <div className="grid gap-10 xl:grid-cols-2">
          <div>
            <h3 className="mb-5 text-xl font-semibold text-slate-950">Latest news</h3>
            <div className="grid gap-5">
              {news.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-5 text-xl font-semibold text-slate-950">Research reports</h3>
            <div className="grid gap-5">
              {reports.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-xl font-semibold text-slate-950">Planning tools</h3>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {tools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
