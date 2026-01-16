import { getImageUrl, type Movie } from "@/lib/tmdb"

interface PageHeroProps {
  title: string
  description: string
  backgroundMovie?: Movie | null
}

export function PageHero({ title, description, backgroundMovie }: PageHeroProps) {
  return (
    <section className="relative min-h-[50vh] flex items-end">
      {backgroundMovie?.backdrop_path && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${getImageUrl(backgroundMovie.backdrop_path, "original")})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
        </div>
      )}
      {!backgroundMovie?.backdrop_path && (
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-background" />
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12 pt-32 w-full">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{title}</h1>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    </section>
  )
}
