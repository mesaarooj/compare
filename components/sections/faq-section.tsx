import type { FaqItem } from '@/types/common';

export function FAQSection({ title = 'Frequently asked questions', items }: { title?: string; items: FaqItem[] }) {
  return (
    <section className="container-page pb-20">
      <div className="max-w-4xl">
        <span className="eyebrow">Support</span>
        <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 lg:text-4xl">{title}</h2>
      </div>
      <div className="mt-8 space-y-4">
        {items.map((item) => (
          <details key={item.question} className="surface rounded-[1.5rem] p-5">
            <summary className="cursor-pointer list-none text-lg font-semibold text-slate-950 marker:hidden">
              {item.question}
            </summary>
            <p className="mt-4 text-base leading-7 text-slate-600">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
