"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { type Movie, getImageUrl } from "@/lib/tmdb"
import { Star, Play } from "lucide-react"

interface MovieCardProps {
  movie: Movie
  isDragging?: boolean
}

export function MovieCard({ movie, isDragging = false }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const title = movie.title || movie.name || "Sem título"
  const year = movie.release_date?.split("-")[0] || movie.first_air_date?.split("-")[0] || ""

  const mediaType = movie.media_type || (movie.title ? "movie" : "tv")
  const detailUrl = mediaType === "tv" ? `/series/${movie.id}` : `/filmes/${movie.id}`

  const handleClick = (e: React.MouseEvent) => {
    if (isDragging) {
      e.preventDefault()
      e.stopPropagation()
      return false
    }
  }

  return (
    <article
      className="group relative flex-shrink-0 w-[180px] md:w-[200px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={detailUrl} onClick={handleClick} draggable={false}>
        <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-muted">
          <Image
            src={getImageUrl(movie.poster_path) || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 180px, 200px"
            draggable={false}
          />
          <div
            className={`absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />
          <div
            className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ${
              isHovered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <span className="w-full flex items-center justify-center gap-2 py-2 bg-accent text-accent-foreground text-sm font-medium rounded-lg hover:bg-accent/90 transition-colors">
              <Play className="w-4 h-4 fill-current" />
              Assistir
            </span>
          </div>
        </div>
        <div className="mt-3 space-y-1">
          <h3 className="font-medium text-sm line-clamp-1 group-hover:text-accent transition-colors">{title}</h3>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{year}</span>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-accent fill-accent" />
              <span>{movie.vote_average.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}
