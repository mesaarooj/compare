import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableWrapper,
} from '@/components/ui/table';
import { formatScore } from '@/lib/utils/format';
import type { Product } from '@/types/product';

export function ComparisonTable({
  products,
  title = 'Quick comparison table',
}: {
  products: Product[];
  title?: string;
}) {
  return (
    <section className="surface overflow-hidden rounded-[1.75rem]">
      <div className="border-b border-slate-200 px-6 py-5">
        <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
        <p className="mt-2 text-sm text-slate-600">
          A compact comparison view that can later be expanded into sortable, API-driven tables.
        </p>
      </div>
      <TableWrapper>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Provider</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>{products[0]?.heroMetric.label ?? 'Key metric'}</TableHead>
              <TableHead>{products[0]?.secondaryMetric.label ?? 'Secondary metric'}</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Highlights</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-semibold text-slate-900">{product.provider}</TableCell>
                <TableCell>
                  <div>
                    <p className="font-semibold text-slate-900">{product.name}</p>
                    <p className="mt-1 text-sm text-slate-500">{product.type}</p>
                  </div>
                </TableCell>
                <TableCell>{product.heroMetric.value}</TableCell>
                <TableCell>{product.secondaryMetric.value}</TableCell>
                <TableCell>{formatScore(product.score)}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableWrapper>
    </section>
  );
}
