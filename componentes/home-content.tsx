"use client"

import { useState, useCallback } from "react"
import { type Movie, searchMulti } from "@/lib/tmdb"
import { Header } from "./header"
import { Hero } from "./hero"
import { MovieRow } from "./movie-row"
import { SearchResults } from "./search-results"
import { Footer } from "./footer"
import { RowSkeleton } from "./loading-skeleton"

interface HomeContentProps {
  trending: Movie[]
  movies: Movie[]
  series: Movie[]
  topRated: Movie[]
  romanceMovies: Movie[]
  actionMovies: Movie[]
}

export function HomeContent({ trending, movies, series, topRated, romanceMovies, actionMovies }: HomeContentProps) {
  const [searchResults, setSearchResults] = useState<Movie[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query)

    if (!query) {
      setSearchResults([])
      return
    }

    setIsSearching(true)
    try {
      const results = await searchMulti(query)
      setSearchResults(results)
    } catch (error) {
      console.error("Search error:", error)
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }, [])

  const showSearchResults = searchQuery.length > 0

  return (
    <main className="min-h-screen bg-background">
      <Header onSearch={handleSearch} isSearching={isSearching} />

      {showSearchResults ? (
        <div className="pt-24">
          {isSearching ? <RowSkeleton /> : <SearchResults results={searchResults} query={searchQuery} />}
        </div>
      ) : (
        <>
          {trending.length > 0 && <Hero movies={trending} />}

          {trending.length > 0 && <MovieRow title="Em Alta" movies={trending} />}

          {topRated.length > 0 && <MovieRow title="Filmes com Melhores Notas" movies={topRated} />}

          {movies.length > 0 && <MovieRow title="Filmes Populares" movies={movies} id="filmes" />}

          {actionMovies.length > 0 && <MovieRow title="Ação" movies={actionMovies} />}

          {romanceMovies.length > 0 && <MovieRow title="Romance" movies={romanceMovies} />}

          {series.length > 0 && <MovieRow title="Séries Populares" movies={series} id="series" />}
        </>
      )}

      <Footer />
    </main>
  )
}
