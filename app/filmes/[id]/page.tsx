import { notFound } from "next/navigation"
import { getMovieDetails, getMovieVideos, getSimilarMovies } from "@/lib/tmdb"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MovieRow } from "@/components/movie-row"
import { DetailHero } from "@/components/detail-hero"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  try {
    const movie = await getMovieDetails(Number(id))
    return {
      title: `${movie.title} | Cineverse`,
      description: movie.overview,
    }
  } catch {
    return {
      title: "Filme | Cineverse",
    }
  }
}

export default async function MovieDetailPage({ params }: Props) {
  const { id } = await params

  let movie
  let videos
  let similar

  try {
    movie = await getMovieDetails(Number(id))
  } catch {
    notFound()
  }

  try {
    videos = await getMovieVideos(Number(id))

    if (!videos || videos.length === 0) {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${process.env.TMDB_API_KEY}&language=en-US`,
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
    similar = await getSimilarMovies(Number(id))
  } catch {
    similar = []
  }

  const trailer =
    videos.find((v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")) ||
    videos.find((v) => v.site === "YouTube")

  const similarWithType = similar.map((m) => ({ ...m, media_type: "movie" as const }))

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <DetailHero
        title={movie.title || "Sem título"}
        overview={movie.overview}
        backdrop={movie.backdrop_path}
        poster={movie.poster_path}
        rating={movie.vote_average}
        year={movie.release_date?.split("-")[0]}
        runtime={movie.runtime}
        genres={movie.genres}
        tagline={movie.tagline}
        mediaType="Filme"
        trailerKey={trailer?.key || null}
      />

      {similarWithType.length > 0 && <MovieRow title="Filmes Similares" movies={similarWithType} />}

      <Footer />
    </main>
  )
}
