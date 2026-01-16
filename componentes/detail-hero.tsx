"use client"

import { useState } from "react"
import Image from "next/image"
import { getImageUrl } from "@/lib/tmdb"
import { Star, Play, Clock, Calendar, Film } from "lucide-react"
import { CustomPlayer } from "./custom-player"

interface DetailHeroProps {
  title: string
  overview: string
  backdrop: string | null
  poster: string | null
  rating: number
  year?: string
  runtime?: number
  seasons?: number
  genres?: { id: number; name: string }[]
  tagline?: string
  mediaType: string
  trailerKey?: string | null
}

export function DetailHero({
  title,
  overview,
  backdrop,
  poster,
  rating,
  year,
  runtime,
  seasons,
  genres,
  tagline,
  mediaType,
  trailerKey,
}: DetailHeroProps) {
  const [showPlayer, setShowPlayer] = useState(false)

  const formatRuntime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}min` : `${mins}min`
  }

  return (
    <>
      {showPlayer && trailerKey && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
          <div className="w-full max-w-6xl">
            <CustomPlayer
              videoKey={trailerKey}
              title={title}
              poster={backdrop ? getImageUrl(backdrop, "original") : undefined}
              onClose={() => setShowPlayer(false)}
            />
          </div>
        </div>
      )}

      <section className="relative min-h-[90vh] flex items-end">
        {backdrop && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${getImageUrl(backdrop, "original")})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
          </div>
        )}
        {!backdrop && <div className="absolute inset-0 bg-gradient-to-b from-accent/10 to-background" />}

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 pt-32 w-full">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Poster */}
            {poster && (
              <div className="flex-shrink-0 w-[200px] md:w-[280px] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                <Image
                  src={getImageUrl(poster, "w500") || "/placeholder.svg"}
                  alt={title}
                  width={280}
                  height={420}
                  className="w-full h-auto"
                />
              </div>
            )}

            {/* Info */}
            <div className="flex-1 max-w-2xl">
              <span className="inline-block px-3 py-1 mb-4 text-xs font-medium uppercase tracking-wider bg-accent/20 text-accent rounded-full">
                {mediaType}
              </span>

              <h1 className="text-3xl md:text-5xl font-bold mb-3 text-balance leading-tight">{title}</h1>

              {tagline && <p className="text-lg text-muted-foreground italic mb-4">"{tagline}"</p>}

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-accent fill-accent" />
                  <span className="font-semibold text-foreground">{rating.toFixed(1)}</span>
                </div>
                {year && (
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{year}</span>
                  </div>
                )}
                {runtime && (
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{formatRuntime(runtime)}</span>
                  </div>
                )}
                {seasons && (
                  <div className="flex items-center gap-1.5">
                    <Film className="w-4 h-4" />
                    <span>
                      {seasons} {seasons === 1 ? "Temporada" : "Temporadas"}
                    </span>
                  </div>
                )}
              </div>

              {/* Genres */}
              {genres && genres.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 text-xs font-medium bg-muted rounded-full text-muted-foreground"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              {/* Overview */}
              <p className="text-muted-foreground leading-relaxed mb-8">{overview || "Sinopse não disponível."}</p>

              <button
                onClick={() => setShowPlayer(true)}
                disabled={!trailerKey}
                className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-medium rounded-full hover:bg-accent/90 transition-all shadow-lg shadow-accent/20 hover:shadow-accent/30 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <Play className="w-5 h-5 fill-current" />
                Assistir Agora
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
