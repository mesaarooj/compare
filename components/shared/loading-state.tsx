export function LoadingState({ title = 'Loading content...' }: { title?: string }) {
  return (
    <div className="container-page section-space">
      <div className="animate-pulse space-y-6">
        <div className="h-6 w-40 rounded-full bg-slate-200" />
        <div className="h-16 w-full max-w-3xl rounded-[2rem] bg-slate-200" />
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="surface h-56 rounded-[1.5rem] bg-white/70 p-6">
              <div className="h-full rounded-[1rem] bg-slate-100" />
            </div>
          ))}
        </div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
      </div>
    </div>
  );
}
