import { NextResponse } from "next/server"

const TMDB_API_KEY = process.env.TMDB_API_KEY
const BASE_URL = "https://api.themoviedb.org/3"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")

  if (!query) {
    return NextResponse.json({ results: [] })
  }

  if (!TMDB_API_KEY) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 })
  }

  try {
    const res = await fetch(
      `${BASE_URL}/search/multi?api_key=${TMDB_API_KEY}&language=pt-BR&query=${encodeURIComponent(query)}&include_adult=false`,
      { next: { revalidate: 600 } },
    )

    if (!res.ok) {
      throw new Error("Failed to search")
    }

    const data = await res.json()

    // Filter results to only include movies and TV shows with posters
    const filteredResults = data.results.filter(
      (item: any) => (item.media_type === "movie" || item.media_type === "tv") && item.poster_path,
    )

    return NextResponse.json({ results: filteredResults })
  } catch (error) {
    console.error("Search error:", error)
    return NextResponse.json({ error: "Search failed" }, { status: 500 })
  }
}