import type { Metadata } from 'next';

import {
  LibraryBig,
  Newspaper,
  PackageSearch,
  Sparkles,
  Trophy,
  Wrench,
} from 'lucide-react';

import { DashboardSummaryCard } from '@/components/cards/dashboard-summary-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableWrapper,
} from '@/components/ui/table';
import { contentService } from '@/lib/services/content.service';
import { dashboardService } from '@/lib/services/dashboard.service';
import { buildMetadata } from '@/lib/utils/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Dashboard',
    description: 'Protected dashboard for managing demo finance comparison content.',
  },
  '/dashboard',
);

export default async function DashboardPage() {
  const [dashboardContent, dashboardData] = await Promise.all([
    contentService.getDashboardPageContent(),
    dashboardService.getDashboardData(),
  ]);

  return (
    <div className="space-y-8">
      <section className="hero-grid px-6 py-10 sm:px-8">
        <span className="eyebrow">{dashboardContent.label}</span>
        <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 lg:text-5xl">
          {dashboardContent.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
          {dashboardContent.description}
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <DashboardSummaryCard
            label="Categories"
            value={dashboardData.counts.categories}
            icon={<LibraryBig className="h-5 w-5" />}
          />
          <DashboardSummaryCard
            label="Products"
            value={dashboardData.counts.products}
            icon={<PackageSearch className="h-5 w-5" />}
          />
          <DashboardSummaryCard
            label="Editorial"
            value={dashboardData.counts.guides + dashboardData.counts.news + dashboardData.counts.reports}
            icon={<Newspaper className="h-5 w-5" />}
          />
          <DashboardSummaryCard
            label="Awards"
            value={dashboardData.counts.awards}
            icon={<Trophy className="h-5 w-5" />}
          />
          <DashboardSummaryCard
            label="Tools"
            value={dashboardData.counts.tools}
            icon={<Wrench className="h-5 w-5" />}
          />
          <DashboardSummaryCard
            label="Collections ready"
            value="JSON"
            icon={<Sparkles className="h-5 w-5" />}
          />
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-[1.75rem]">
          <CardContent className="p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">Planned next steps</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  The UI scaffold is ready for real persistence, auditing, and role-based content workflows.
                </p>
              </div>
              <Badge>TODO</Badge>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              {dashboardContent.todo.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card className="rounded-[1.75rem] bg-slate-950 text-white">
          <CardContent className="p-6 sm:p-8">
            <p className="text-sm font-semibold">Scaffolded content actions</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              These buttons intentionally stop at the UI layer. Wire them to REST endpoints or a CMS backend later.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button variant="outline" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                Add category
              </Button>
              <Button variant="outline" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                Add product
              </Button>
              <Button variant="outline" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                Add guide
              </Button>
              <Button variant="outline" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                Add report
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section id="categories" className="surface rounded-[1.75rem] p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Categories</h2>
            <p className="mt-2 text-sm text-slate-600">Demo category records sourced from data/categories.json.</p>
          </div>
          <Badge variant="outline">Read-only demo</Badge>
        </div>
        <TableWrapper>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Group</TableHead>
                <TableHead>Featured products</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dashboardData.categories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="font-semibold text-slate-900">{category.title}</TableCell>
                  <TableCell>{category.slug}</TableCell>
                  <TableCell>{category.group}</TableCell>
                  <TableCell>{category.featuredProductIds.length}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableWrapper>
      </section>

      <section id="products" className="surface rounded-[1.75rem] p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Products</h2>
            <p className="mt-2 text-sm text-slate-600">Representative product cards for each finance and utility category.</p>
          </div>
          <Badge variant="outline">API-ready list</Badge>
        </div>
        <TableWrapper>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Provider</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Featured</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dashboardData.products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-semibold text-slate-900">{product.provider}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{product.categorySlug}</TableCell>
                  <TableCell>{product.score.toFixed(1)}</TableCell>
                  <TableCell>{product.featured ? 'Yes' : 'No'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableWrapper>
      </section>

      <section id="editorial" className="grid gap-5 xl:grid-cols-3">
        <Card className="rounded-[1.75rem] xl:col-span-1">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Guides</h2>
            <div className="mt-5 space-y-4">
              {dashboardData.guides.map((guide) => (
                <div key={guide.id} className="rounded-2xl border border-slate-200 px-4 py-3">
                  <p className="font-semibold text-slate-900">{guide.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{guide.categorySlugs.join(', ')}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-[1.75rem] xl:col-span-1">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">News</h2>
            <div className="mt-5 space-y-4">
              {dashboardData.news.map((article) => (
                <div key={article.id} className="rounded-2xl border border-slate-200 px-4 py-3">
                  <p className="font-semibold text-slate-900">{article.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{article.categorySlugs.join(', ')}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-[1.75rem] xl:col-span-1">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Reports</h2>
            <div className="mt-5 space-y-4">
              {dashboardData.reports.map((report) => (
                <div key={report.id} className="rounded-2xl border border-slate-200 px-4 py-3">
                  <p className="font-semibold text-slate-900">{report.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{report.reportType}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section id="awards" className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <Card className="rounded-[1.75rem]">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Awards</h2>
            <div className="mt-5 space-y-4">
              {dashboardData.awards.map((award) => (
                <div key={award.id} className="rounded-2xl border border-slate-200 px-4 py-3">
                  <p className="font-semibold text-slate-900">{award.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{award.year} · {award.badgeLabel}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-[1.75rem]">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Tools</h2>
            <div className="mt-5 space-y-4">
              {dashboardData.tools.map((tool) => (
                <div key={tool.id} className="rounded-2xl border border-slate-200 px-4 py-3">
                  <p className="font-semibold text-slate-900">{tool.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{tool.outcome}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
