import {
  getPopularSeries,
  getTopRatedSeries,
  getAiringTodaySeries,
  getOnTheAirSeries,
  getSeriesByGenre,
  GENRE_IDS,
} from "@/lib/tmdb"
import { Header } from "@/components/header"
import { PageHero } from "@/components/page-hero"
import { MovieRow } from "@/components/movie-row"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Séries | Cineverse",
  description: "Explore as melhores séries de todos os gêneros",
}

export default async function SeriesPage() {
  const [popular, topRated, airingToday, onTheAir, action, drama, comedy, scifi, crime] = await Promise.all([
    getPopularSeries(),
    getTopRatedSeries(),
    getAiringTodaySeries(),
    getOnTheAirSeries(),
    getSeriesByGenre(GENRE_IDS.TV_ACTION),
    getSeriesByGenre(GENRE_IDS.TV_DRAMA),
    getSeriesByGenre(GENRE_IDS.TV_COMEDY),
    getSeriesByGenre(GENRE_IDS.TV_SCIFI),
    getSeriesByGenre(GENRE_IDS.TV_CRIME),
  ])

  // Adiciona media_type para todas as séries
  const addMediaType = (series: typeof popular) => series.map((s) => ({ ...s, media_type: "tv" as const }))

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <PageHero
        title="Séries"
        description="Mergulhe nas melhores séries do momento. Drama, comédia, ação e muito mais."
        backgroundMovie={popular[0]}
      />

      {airingToday.length > 0 && <MovieRow title="No Ar Hoje" movies={addMediaType(airingToday)} />}
      {popular.length > 0 && <MovieRow title="Populares" movies={addMediaType(popular)} />}
      {topRated.length > 0 && <MovieRow title="Melhores Avaliações" movies={addMediaType(topRated)} />}
      {onTheAir.length > 0 && <MovieRow title="Em Exibição" movies={addMediaType(onTheAir)} />}
      {action.length > 0 && <MovieRow title="Ação e Aventura" movies={addMediaType(action)} />}
      {drama.length > 0 && <MovieRow title="Drama" movies={addMediaType(drama)} />}
      {comedy.length > 0 && <MovieRow title="Comédia" movies={addMediaType(comedy)} />}
      {scifi.length > 0 && <MovieRow title="Ficção Científica e Fantasia" movies={addMediaType(scifi)} />}
      {crime.length > 0 && <MovieRow title="Crime" movies={addMediaType(crime)} />}

      <Footer />
    </main>
  )
}
