const TMDB_API_KEY = process.env.TMDB_API_KEY
const BASE_URL = "https://api.themoviedb.org/3"
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p"

export interface Movie {
  id: number
  title?: string
  name?: string
  poster_path: string | null
  backdrop_path: string | null
  overview: string
  vote_average: number
  release_date?: string
  first_air_date?: string
  media_type?: string
  genres?: { id: number; name: string }[]
  runtime?: number
  number_of_seasons?: number
  tagline?: string
}

export interface Video {
  id: string
  key: string
  name: string
  site: string
  type: string
}

export interface TMDBResponse {
  results: Movie[]
  page: number
  total_pages: number
  total_results: number
}

export interface Episode {
  id: number
  name: string
  overview: string
  still_path: string | null
  episode_number: number
  season_number: number
  air_date: string
  runtime: number | null
  vote_average: number
}

export interface Season {
  id: number
  name: string
  overview: string
  poster_path: string | null
  season_number: number
  episode_count: number
  air_date: string
}

export interface SeasonDetails {
  id: number
  name: string
  overview: string
  poster_path: string | null
  season_number: number
  episodes: Episode[]
}

export function getImageUrl(path: string | null, size = "w500"): string {
  if (!path) return "/abstract-movie-poster.png"
  return `${IMAGE_BASE_URL}/${size}${path}`
}

export async function getTrending(): Promise<Movie[]> {
  const res = await fetch(`${BASE_URL}/trending/all/week?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch trending")
  const data: TMDBResponse = await res.json()
  return data.results
}

export async function getPopularMovies(): Promise<Movie[]> {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch movies")
  const data: TMDBResponse = await res.json()
  return data.results
}

export async function getPopularSeries(): Promise<Movie[]> {
  const res = await fetch(`${BASE_URL}/tv/popular?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch series")
  const data: TMDBResponse = await res.json()
  return data.results
}

export async function searchMulti(query: string): Promise<Movie[]> {
  const res = await fetch(
    `${BASE_URL}/search/multi?api_key=${TMDB_API_KEY}&language=pt-BR&query=${encodeURIComponent(query)}`,
    { next: { revalidate: 600 } },
  )
  if (!res.ok) throw new Error("Failed to search")
  const data: TMDBResponse = await res.json()
  return data.results.filter((item) => item.poster_path)
}

export async function getTopRatedMovies(): Promise<Movie[]> {
  const res = await fetch(`${BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch top rated movies")
  const data: TMDBResponse = await res.json()
  return data.results
}

export async function getMoviesByGenre(genreId: number): Promise<Movie[]> {
  const res = await fetch(
    `${BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=pt-BR&with_genres=${genreId}&sort_by=popularity.desc`,
    { next: { revalidate: 3600 } },
  )
  if (!res.ok) throw new Error("Failed to fetch movies by genre")
  const data: TMDBResponse = await res.json()
  return data.results
}

// IDs de gêneros do TMDB
export const GENRE_IDS = {
  ACTION: 28,
  ROMANCE: 10749,
  COMEDY: 35,
  HORROR: 27,
  SCIFI: 878,
  DRAMA: 18,
  THRILLER: 53,
  DOCUMENTARY: 99,
  ANIMATION: 16,
  // TV Genres
  TV_ACTION: 10759,
  TV_COMEDY: 35,
  TV_DRAMA: 18,
  TV_SCIFI: 10765,
  TV_CRIME: 80,
} as const

export async function getMovieDetails(id: number): Promise<Movie> {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch movie details")
  return res.json()
}

export async function getSeriesDetails(id: number): Promise<Movie> {
  const res = await fetch(`${BASE_URL}/tv/${id}?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch series details")
  return res.json()
}

export async function getMovieVideos(id: number): Promise<Video[]> {
  const res = await fetch(`${BASE_URL}/movie/${id}/videos?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch movie videos")
  const data = await res.json()
  return data.results
}

export async function getSeriesVideos(id: number): Promise<Video[]> {
  const res = await fetch(`${BASE_URL}/tv/${id}/videos?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch series videos")
  const data = await res.json()
  return data.results
}

export async function getSimilarMovies(id: number): Promise<Movie[]> {
  const res = await fetch(`${BASE_URL}/movie/${id}/similar?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch similar movies")
  const data: TMDBResponse = await res.json()
  return data.results
}

export async function getSimilarSeries(id: number): Promise<Movie[]> {
  const res = await fetch(`${BASE_URL}/tv/${id}/similar?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch similar series")
  const data: TMDBResponse = await res.json()
  return data.results
}

export async function getTopRatedSeries(): Promise<Movie[]> {
  const res = await fetch(`${BASE_URL}/tv/top_rated?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch top rated series")
  const data: TMDBResponse = await res.json()
  return data.results
}

export async function getSeriesByGenre(genreId: number): Promise<Movie[]> {
  const res = await fetch(
    `${BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&language=pt-BR&with_genres=${genreId}&sort_by=popularity.desc`,
    { next: { revalidate: 3600 } },
  )
  if (!res.ok) throw new Error("Failed to fetch series by genre")
  const data: TMDBResponse = await res.json()
  return data.results
}

export async function getNowPlayingMovies(): Promise<Movie[]> {
  const res = await fetch(`${BASE_URL}/movie/now_playing?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch now playing movies")
  const data: TMDBResponse = await res.json()
  return data.results
}

export async function getUpcomingMovies(): Promise<Movie[]> {
  const res = await fetch(`${BASE_URL}/movie/upcoming?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch upcoming movies")
  const data: TMDBResponse = await res.json()
  return data.results
}

export async function getAiringTodaySeries(): Promise<Movie[]> {
  const res = await fetch(`${BASE_URL}/tv/airing_today?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch airing today series")
  const data: TMDBResponse = await res.json()
  return data.results
}

export async function getOnTheAirSeries(): Promise<Movie[]> {
  const res = await fetch(`${BASE_URL}/tv/on_the_air?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch on the air series")
  const data: TMDBResponse = await res.json()
  return data.results
}

export async function getSeasonDetails(seriesId: number, seasonNumber: number): Promise<SeasonDetails> {
  const res = await fetch(`${BASE_URL}/tv/${seriesId}/season/${seasonNumber}?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch season details")
  return res.json()
}

export async function getSeriesSeasons(seriesId: number): Promise<Season[]> {
  const res = await fetch(`${BASE_URL}/tv/${seriesId}?api_key=${TMDB_API_KEY}&language=pt-BR`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Failed to fetch series")
  const data = await res.json()
  return data.seasons?.filter((s: Season) => s.season_number > 0) || []
}
