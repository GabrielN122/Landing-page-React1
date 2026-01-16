import { notFound } from "next/navigation"
import { getSeriesDetails, getSeriesVideos, getSimilarSeries, getSeasonDetails, type SeasonDetails } from "@/lib/tmdb"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MovieRow } from "@/components/movie-row"
import { DetailHero } from "@/components/detail-hero"
import { EpisodeList } from "@/components/episode-list"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  try {
    const series = await getSeriesDetails(Number(id))
    return {
      title: `${series.name} | Cineverse`,
      description: series.overview,
    }
  } catch {
    return {
      title: "Série | Cineverse",
    }
  }
}

export default async function SeriesDetailPage({ params }: Props) {
  const { id } = await params

  let series
  let videos
  let similar
  let seasonsWithEpisodes: SeasonDetails[] = []

  try {
    series = await getSeriesDetails(Number(id))
  } catch {
    notFound()
  }

  try {
    videos = await getSeriesVideos(Number(id))

    if (!videos || videos.length === 0) {
      const res = await fetch(
        `https://api.themoviedb.org/3/tv/${id}/videos?api_key=${process.env.TMDB_API_KEY}&language=en-US`,
        { next: { revalidate: 3600 } },
      )
      if (res.ok) {
        const data = await res.json()
        videos = data.results || []
      }
    }
  } catch {
    videos = []
  }

  try {
    similar = await getSimilarSeries(Number(id))
  } catch {
    similar = []
  }

  try {
    const seasons = (series as any).seasons?.filter((s: any) => s.season_number > 0) || []
    const seasonPromises = seasons.map((season: any) =>
      getSeasonDetails(Number(id), season.season_number).catch(() => null),
    )
    const results = await Promise.all(seasonPromises)
    seasonsWithEpisodes = results.filter((s): s is SeasonDetails => s !== null)
  } catch {
    seasonsWithEpisodes = []
  }

  const trailer =
    videos.find((v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")) ||
    videos.find((v) => v.site === "YouTube")

  const similarWithType = similar.map((s) => ({ ...s, media_type: "tv" as const }))

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <DetailHero
        title={series.name || "Sem título"}
        overview={series.overview}
        backdrop={series.backdrop_path}
        poster={series.poster_path}
        rating={series.vote_average}
        year={series.first_air_date?.split("-")[0]}
        seasons={series.number_of_seasons}
        genres={series.genres}
        tagline={series.tagline}
        mediaType="Série"
        trailerKey={trailer?.key || null}
      />

      {seasonsWithEpisodes.length > 0 && (
        <EpisodeList
          seasons={seasonsWithEpisodes}
          seriesTitle={series.name || "Série"}
          trailerKey={trailer?.key || null}
        />
      )}

      {similarWithType.length > 0 && <MovieRow title="Séries Similares" movies={similarWithType} />}

      <Footer />
    </main>
  )
}
