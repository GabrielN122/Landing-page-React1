import { Suspense } from "react"
import {
  getTrending,
  getPopularMovies,
  getPopularSeries,
  getTopRatedMovies,
  getMoviesByGenre,
  GENRE_IDS,
} from "@/lib/tmdb"
import { HomeContent } from "@/components/home-content"
import { HeroSkeleton, RowSkeleton } from "@/components/loading-skeleton"
import { ApiKeySetup } from "@/components/api-key-setup"

async function getMovieData() {
  if (!process.env.TMDB_API_KEY) {
    return {
      trending: [],
      movies: [],
      series: [],
      topRated: [],
      romanceMovies: [],
      actionMovies: [],
      missingApiKey: true,
    }
  }

  try {
    const [trending, movies, series, topRated, romanceMovies, actionMovies] = await Promise.all([
      getTrending(),
      getPopularMovies(),
      getPopularSeries(),
      getTopRatedMovies(),
      getMoviesByGenre(GENRE_IDS.ROMANCE),
      getMoviesByGenre(GENRE_IDS.ACTION),
    ])
    return { trending, movies, series, topRated, romanceMovies, actionMovies, missingApiKey: false }
  } catch (error) {
    console.error("Error fetching movie data:", error)
    return {
      trending: [],
      movies: [],
      series: [],
      topRated: [],
      romanceMovies: [],
      actionMovies: [],
      missingApiKey: false,
    }
  }
}

export default async function HomePage() {
  const { trending, movies, series, topRated, romanceMovies, actionMovies, missingApiKey } = await getMovieData()

  if (missingApiKey) {
    return <ApiKeySetup />
  }

  return (
    <Suspense
      fallback={
        <>
          <HeroSkeleton />
          <RowSkeleton />
          <RowSkeleton />
        </>
      }
    >
      <HomeContent
        trending={trending}
        movies={movies}
        series={series}
        topRated={topRated}
        romanceMovies={romanceMovies}
        actionMovies={actionMovies}
      />
    </Suspense>
  )
}
