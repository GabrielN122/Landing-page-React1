export function HeroSkeleton() {
  return (
    <section className="relative min-h-[85vh] flex items-end bg-muted animate-pulse">
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 pt-40">
        <div className="max-w-2xl space-y-4">
          <div className="h-6 w-24 bg-border rounded-full" />
          <div className="h-12 w-3/4 bg-border rounded-lg" />
          <div className="h-4 w-32 bg-border rounded-lg" />
          <div className="h-20 w-full bg-border rounded-lg" />
          <div className="h-12 w-40 bg-border rounded-full" />
        </div>
      </div>
    </section>
  )
}

export function RowSkeleton() {
  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-8 w-48 bg-muted rounded-lg mb-6 animate-pulse" />
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex-shrink-0 w-[200px] space-y-3">
              <div className="aspect-[2/3] bg-muted rounded-xl animate-pulse" />
              <div className="h-4 w-3/4 bg-muted rounded animate-pulse" />
              <div className="h-3 w-1/2 bg-muted rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
