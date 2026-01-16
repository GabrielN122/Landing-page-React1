import {
  getPopularMovies,
  getTopRatedMovies,
  getNowPlayingMovies,
  getUpcomingMovies,
  getMoviesByGenre,
  GENRE_IDS,
} from "@/lib/tmdb"
import { Header } from "@/components/header"
import { PageHero } from "@/components/page-hero"
import { MovieRow } from "@/components/movie-row"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Filmes | Cineverse",
  description: "Explore os melhores filmes de todos os gêneros",
}

export default async function FilmesPage() {
  const [popular, topRated, nowPlaying, upcoming, action, romance, comedy, horror, scifi, thriller, animation] =
    await Promise.all([
      getPopularMovies(),
      getTopRatedMovies(),
      getNowPlayingMovies(),
      getUpcomingMovies(),
      getMoviesByGenre(GENRE_IDS.ACTION),
      getMoviesByGenre(GENRE_IDS.ROMANCE),
      getMoviesByGenre(GENRE_IDS.COMEDY),
      getMoviesByGenre(GENRE_IDS.HORROR),
      getMoviesByGenre(GENRE_IDS.SCIFI),
      getMoviesByGenre(GENRE_IDS.THRILLER),
      getMoviesByGenre(GENRE_IDS.ANIMATION),
    ])

  // Adiciona media_type para todos os filmes
  const addMediaType = (movies: typeof popular) => movies.map((m) => ({ ...m, media_type: "movie" as const }))

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <PageHero
        title="Filmes"
        description="Descubra os melhores filmes de todos os gêneros. De clássicos atemporais a lançamentos recentes."
        backgroundMovie={popular[0]}
      />

      {nowPlaying.length > 0 && <MovieRow title="Em Cartaz" movies={addMediaType(nowPlaying)} />}
      {popular.length > 0 && <MovieRow title="Populares" movies={addMediaType(popular)} />}
      {topRated.length > 0 && <MovieRow title="Melhores Avaliações" movies={addMediaType(topRated)} />}
      {upcoming.length > 0 && <MovieRow title="Em Breve" movies={addMediaType(upcoming)} />}
      {action.length > 0 && <MovieRow title="Ação" movies={addMediaType(action)} />}
      {romance.length > 0 && <MovieRow title="Romance" movies={addMediaType(romance)} />}
      {comedy.length > 0 && <MovieRow title="Comédia" movies={addMediaType(comedy)} />}
      {horror.length > 0 && <MovieRow title="Terror" movies={addMediaType(horror)} />}
      {scifi.length > 0 && <MovieRow title="Ficção Científica" movies={addMediaType(scifi)} />}
      {thriller.length > 0 && <MovieRow title="Suspense" movies={addMediaType(thriller)} />}
      {animation.length > 0 && <MovieRow title="Animação" movies={addMediaType(animation)} />}

      <Footer />
    </main>
  )
}
