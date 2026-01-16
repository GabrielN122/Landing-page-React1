"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Search, Film, X, Menu, Loader2 } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { type Movie, getImageUrl } from "@/lib/tmdb"

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(handler)
  }, [value, delay])
  return debouncedValue
}

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [suggestions, setSuggestions] = useState<Movie[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const suggestionsRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const router = useRouter()

  const debouncedQuery = useDebounce(searchQuery, 300)

  useEffect(() => {
    if (searchOpen && inputRef.current) {
      const timer = setTimeout(() => inputRef.current?.focus(), 100)
      return () => clearTimeout(timer)
    }
  }, [searchOpen])

  useEffect(() => {
    async function fetchSuggestions() {
      if (!debouncedQuery || debouncedQuery.length < 2) {
        setSuggestions([])
        return
      }

      setIsLoading(true)
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(debouncedQuery)}`)
        if (res.ok) {
          const data = await res.json()
          setSuggestions(data.results.slice(0, 6))
        }
      } catch (error) {
        console.error("Search error:", error)
        setSuggestions([])
      } finally {
        setIsLoading(false)
      }
    }
    fetchSuggestions()
  }, [debouncedQuery])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setShowSuggestions(false)
      router.push(`/busca?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleSuggestionClick = (movie: Movie) => {
    const type = movie.media_type || (movie.first_air_date ? "tv" : "movie")
    const path = type === "tv" ? `/series/${movie.id}` : `/filmes/${movie.id}`
    setShowSuggestions(false)
    setSearchQuery("")
    setSearchOpen(false)
    router.push(path)
  }

  const clearSearch = () => {
    setSearchQuery("")
    setSuggestions([])
    setShowSuggestions(false)
    setSearchOpen(false)
  }

  const navLinks = [
    { href: "/", label: "Início" },
    { href: "/filmes", label: "Filmes" },
    { href: "/series", label: "Séries" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="p-2 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors">
              <Film className="w-6 h-6 text-accent" />
            </div>
            <span className="text-xl font-semibold tracking-tight">Cineverse</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href ? "text-accent" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full hover:bg-muted transition-colors"
              aria-label="Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative" ref={suggestionsRef}>
              <div className="flex items-center gap-2">
                <div
                  className={`overflow-hidden transition-all duration-300 ease-out ${
                    searchOpen ? "w-48 md:w-72 opacity-100" : "w-0 opacity-0"
                  }`}
                >
                  <form onSubmit={handleSubmit} className="flex items-center relative">
                    <input
                      ref={inputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value)
                        setShowSuggestions(true)
                      }}
                      onFocus={() => setShowSuggestions(true)}
                      placeholder="Buscar filmes, séries..."
                      className="w-full px-4 py-2 pr-8 bg-muted rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 placeholder:text-muted-foreground"
                    />
                    {isLoading && <Loader2 className="absolute right-3 w-4 h-4 text-muted-foreground animate-spin" />}
                  </form>
                </div>

                {searchOpen ? (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="p-2 rounded-full hover:bg-muted transition-colors"
                    aria-label="Fechar busca"
                  >
                    <X className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" />
                  </button>
                ) : (
                  <button
                    onClick={() => setSearchOpen(true)}
                    className="p-2 rounded-full hover:bg-muted transition-colors"
                    aria-label="Abrir busca"
                  >
                    <Search className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" />
                  </button>
                )}
              </div>

              {searchOpen && showSuggestions && (suggestions.length > 0 || searchQuery.length >= 2) && (
                <div className="absolute top-full right-0 mt-2 w-72 md:w-96 bg-card border border-border rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  {suggestions.length > 0 ? (
                    <>
                      <div className="p-3 border-b border-border">
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Sugestões
                        </span>
                      </div>
                      <div className="max-h-80 overflow-y-auto">
                        {suggestions.map((movie) => {
                          const movieTitle = movie.title || movie.name || "Sem título"
                          const year = movie.release_date?.split("-")[0] || movie.first_air_date?.split("-")[0]
                          const type = movie.media_type || (movie.first_air_date ? "tv" : "movie")

                          return (
                            <button
                              key={movie.id}
                              onClick={() => handleSuggestionClick(movie)}
                              className="w-full flex items-center gap-3 p-3 hover:bg-muted transition-colors text-left"
                            >
                              <div className="w-10 h-14 rounded-md overflow-hidden bg-muted flex-shrink-0">
                                {movie.poster_path ? (
                                  <img
                                    src={getImageUrl(movie.poster_path, "w92") || "/placeholder.svg"}
                                    alt={movieTitle}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center">
                                    <Film className="w-4 h-4 text-muted-foreground" />
                                  </div>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm truncate">{movieTitle}</p>
                                <p className="text-xs text-muted-foreground">
                                  {type === "tv" ? "Série" : "Filme"} {year && `• ${year}`}
                                </p>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                      <button
                        onClick={handleSubmit}
                        className="w-full p-3 text-sm font-medium text-accent hover:bg-accent/10 transition-colors border-t border-border"
                      >
                        Ver todos os resultados para "{searchQuery}"
                      </button>
                    </>
                  ) : searchQuery.length >= 2 && !isLoading ? (
                    <div className="p-6 text-center">
                      <p className="text-sm text-muted-foreground">Nenhum resultado encontrado</p>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileMenuOpen ? "max-h-48 opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-2 pb-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-accent/10 text-accent"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
