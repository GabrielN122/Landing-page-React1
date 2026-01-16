import { searchMulti, type Movie } from "@/lib/tmdb"
import { MovieCard } from "./movie-card"
import { SearchX, Search } from "lucide-react"

interface SearchPageContentProps {
  query: string
}

async function getSearchResults(query: string): Promise<Movie[]> {
  if (!query || !process.env.TMDB_API_KEY) return []

  try {
    return await searchMulti(query)
  } catch (error) {
    console.error("Search error:", error)
    return []
  }
}

export async function SearchPageContent({ query }: SearchPageContentProps) {
  const results = await getSearchResults(query)

  if (!query) {
    return (
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-6">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">Pesquise por filmes e séries</h2>
          <p className="text-muted-foreground">Use a barra de pesquisa acima para encontrar seus títulos favoritos.</p>
        </div>
      </section>
    )
  }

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
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Resultados da busca</h1>
          <p className="text-muted-foreground">
            {results.length} {results.length === 1 ? "resultado" : "resultados"} para "{query}"
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  )
}
