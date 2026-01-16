import type { Movie } from "@/lib/tmdb"
import { MovieCard } from "./movie-card"
import { SearchX } from "lucide-react"

interface SearchResultsProps {
  results: Movie[]
  query: string
}

export function SearchResults({ results, query }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-6">
            <SearchX className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">Nenhum resultado encontrado</h2>
          <p className="text-muted-foreground">Não encontramos resultados para "{query}". Tente outra busca.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-2">Resultados da busca</h2>
        <p className="text-muted-foreground mb-8">
          {results.length} resultados para "{query}"
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {results.map((movie) => (
            <div key={movie.id} className="w-full">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
