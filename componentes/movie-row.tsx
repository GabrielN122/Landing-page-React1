"use client"

import type React from "react"

import { useRef, useState, useCallback } from "react"
import type { Movie } from "@/lib/tmdb"
import { MovieCard } from "./movie-card"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface MovieRowProps {
  title: string
  movies: Movie[]
  id?: string
}

export function MovieRow({ title, movies, id }: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null)

  const [isDragging, setIsDragging] = useState(false)
  const [hasMoved, setHasMoved] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  const scroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const scrollAmount = direction === "left" ? -600 : 600
      rowRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
    }
  }

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!rowRef.current) return
    setIsDragging(true)
    setHasMoved(false)
    setStartX(e.pageX - rowRef.current.offsetLeft)
    setScrollLeft(rowRef.current.scrollLeft)
  }, [])

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging || !rowRef.current) return
      e.preventDefault()
      const x = e.pageX - rowRef.current.offsetLeft
      const walk = (x - startX) * 1.5
      if (Math.abs(x - startX) > 5) {
        setHasMoved(true)
      }
      rowRef.current.scrollLeft = scrollLeft - walk
    },
    [isDragging, startX, scrollLeft],
  )

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
    setTimeout(() => setHasMoved(false), 100)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setIsDragging(false)
    setTimeout(() => setHasMoved(false), 100)
  }, [])

  return (
    <section id={id} className="py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 rounded-full bg-muted hover:bg-border transition-colors"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 rounded-full bg-muted hover:bg-border transition-colors"
              aria-label="Próximo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div
          ref={rowRef}
          className={`flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-6 px-6 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} isDragging={hasMoved} />
          ))}
        </div>
      </div>
    </section>
  )
}
