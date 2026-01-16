"use client"

import { useEffect, useState, useCallback, useRef } from "react"
import Link from "next/link"
import { type Movie, getImageUrl } from "@/lib/tmdb"
import { Star, ChevronLeft, ChevronRight, Play, Info } from "lucide-react"

interface HeroProps {
  movies: Movie[]
}

export function Hero({ movies }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [trailerKeys, setTrailerKeys] = useState<Record<number, string>>({})
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [progress, setProgress] = useState(0)
  const progressRef = useRef<NodeJS.Timeout | null>(null)
  const slideRef = useRef<NodeJS.Timeout | null>(null)

  const slideDuration = 30000 // 30 seconds
  const progressInterval = 100 // Update progress every 100ms

  const currentMovie = movies[currentIndex]
  const title = currentMovie?.title || currentMovie?.name || "Sem título"
  const year = currentMovie?.release_date?.split("-")[0] || currentMovie?.first_air_date?.split("-")[0] || ""
  const mediaType = currentMovie?.media_type || (currentMovie?.first_air_date ? "tv" : "movie")

  useEffect(() => {
    async function fetchTrailers() {
      for (const movie of movies.slice(0, 5)) {
        try {
          const type = movie.media_type || (movie.first_air_date ? "tv" : "movie")
          const res = await fetch(`/api/videos/${type}/${movie.id}`)
          if (res.ok) {
            const data = await res.json()
            if (data.key) {
              setTrailerKeys((prev) => ({ ...prev, [movie.id]: data.key }))
            }
          }
        } catch (error) {
          console.error("Error fetching trailer:", error)
        }
      }
    }
    if (movies.length > 0) {
      fetchTrailers()
    }
  }, [movies])

  const startTimer = useCallback(() => {
    // Clear existing timers
    if (progressRef.current) clearInterval(progressRef.current)
    if (slideRef.current) clearTimeout(slideRef.current)

    setProgress(0)

    // Progress bar animation
    progressRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100
        return prev + (progressInterval / slideDuration) * 100
      })
    }, progressInterval)

    // Auto slide after 30 seconds
    slideRef.current = setTimeout(() => {
      goToNextSlide()
    }, slideDuration)
  }, [])

  const goToNextSlide = useCallback(() => {
    if (movies.length <= 1) return
    setIsTransitioning(true)

    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.min(movies.length, 5))
      setIsTransitioning(false)
      setProgress(0)
    }, 600)
  }, [movies.length])

  useEffect(() => {
    if (movies.length <= 1) return
    startTimer()

    return () => {
      if (progressRef.current) clearInterval(progressRef.current)
      if (slideRef.current) clearTimeout(slideRef.current)
    }
  }, [movies.length, currentIndex, startTimer])

  const goToSlide = useCallback(
    (index: number) => {
      if (index === currentIndex || isTransitioning) return

      // Clear timers when manually changing
      if (progressRef.current) clearInterval(progressRef.current)
      if (slideRef.current) clearTimeout(slideRef.current)

      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex(index)
        setIsTransitioning(false)
      }, 600)
    },
    [currentIndex, isTransitioning],
  )

  const goToPrevious = useCallback(() => {
    if (isTransitioning) return
    const newIndex = currentIndex === 0 ? Math.min(movies.length, 5) - 1 : currentIndex - 1
    goToSlide(newIndex)
  }, [currentIndex, movies.length, goToSlide, isTransitioning])

  const goToNext = useCallback(() => {
    if (isTransitioning) return
    const newIndex = (currentIndex + 1) % Math.min(movies.length, 5)
    goToSlide(newIndex)
  }, [currentIndex, movies.length, goToSlide, isTransitioning])

  const handleWatchTrailer = () => {
    const trailerKey = trailerKeys[currentMovie?.id]
    if (trailerKey) {
      window.open(`https://www.youtube.com/watch?v=${trailerKey}`, "_blank", "noopener,noreferrer")
    }
  }

  const detailsUrl = mediaType === "tv" ? `/series/${currentMovie?.id}` : `/filmes/${currentMovie?.id}`

  if (!currentMovie) return null

  return (
    <section className="relative min-h-[85vh] flex items-end overflow-hidden group">
      {movies.slice(0, 5).map((movie, index) => (
        <div
          key={movie.id}
          className={`absolute inset-0 transition-all duration-[1200ms] ease-in-out ${
            index === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${getImageUrl(movie.backdrop_path, "original")})`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
        </div>
      ))}

      {movies.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            disabled={isTransitioning}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-background/40 backdrop-blur-md border border-foreground/10 hover:bg-background/60 hover:border-accent/50 transition-all duration-300 opacity-0 group-hover:opacity-100 disabled:opacity-30"
            aria-label="Filme anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={goToNext}
            disabled={isTransitioning}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-background/40 backdrop-blur-md border border-foreground/10 hover:bg-background/60 hover:border-accent/50 transition-all duration-300 opacity-0 group-hover:opacity-100 disabled:opacity-30"
            aria-label="Próximo filme"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      <div
        className={`relative z-10 max-w-7xl mx-auto px-6 pb-24 pt-40 w-full transition-all duration-700 ease-out ${
          isTransitioning ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
        }`}
      >
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-medium uppercase tracking-wider bg-accent/20 text-accent rounded-full">
            Em Destaque
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance leading-tight">{title}</h1>
          <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-accent fill-accent" />
              <span className="font-medium text-foreground">{currentMovie.vote_average.toFixed(1)}</span>
            </div>
            {year && <span>{year}</span>}
            <span className="capitalize">{mediaType === "tv" ? "Série" : "Filme"}</span>
          </div>

          <p className="text-muted-foreground leading-relaxed mb-8 line-clamp-4 text-base md:text-lg">
            {currentMovie.overview || "Sinopse não disponível."}
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            <button
              onClick={handleWatchTrailer}
              disabled={!trailerKeys[currentMovie.id]}
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-full hover:bg-accent/90 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <Play className="w-5 h-5 fill-current" />
              {trailerKeys[currentMovie.id] ? "Assistir Trailer" : "Carregando..."}
            </button>

            <Link
              href={detailsUrl}
              className="inline-flex items-center gap-2 px-8 py-4 bg-foreground/10 backdrop-blur-sm text-foreground font-semibold rounded-full border border-foreground/20 hover:bg-foreground/20 hover:border-foreground/40 hover:scale-105 transition-all duration-300"
            >
              <Info className="w-5 h-5" />
              Detalhes
            </Link>
          </div>
        </div>

        {movies.length > 1 && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
            {movies.slice(0, 5).map((movie, index) => (
              <button
                key={movie.id}
                onClick={() => goToSlide(index)}
                disabled={isTransitioning}
                className="relative h-1.5 rounded-full overflow-hidden transition-all duration-300 disabled:cursor-not-allowed"
                style={{ width: index === currentIndex ? "48px" : "12px" }}
                aria-label={`Ir para slide ${index + 1}`}
              >
                <div className="absolute inset-0 bg-foreground/30" />
                {index === currentIndex && (
                  <div
                    className="absolute inset-y-0 left-0 bg-accent transition-all duration-100 ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                )}
                {index !== currentIndex && (
                  <div className="absolute inset-0 hover:bg-foreground/50 transition-colors" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
