import type { ContentSection } from '@/types/common';

export function RichText({ sections }: { sections: ContentSection[] }) {
  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <section key={section.heading}>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">{section.heading}</h2>
          <div className="mt-4 space-y-4">
            {section.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-base leading-8 text-slate-600">
                {paragraph}
              </p>
            ))}
          </div>
          {section.bullets?.length ? (
            <ul className="mt-5 space-y-3 rounded-[1.5rem] bg-slate-50 p-5 text-sm text-slate-700">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {section.tip ? (
            <div className="mt-5 rounded-[1.5rem] border border-blue-100 bg-blue-50 px-5 py-4 text-sm text-blue-900">
              <span className="font-semibold">Practical tip:</span> {section.tip}
            </div>
          ) : null}
        </section>
      ))}
    </div>
  );
}
