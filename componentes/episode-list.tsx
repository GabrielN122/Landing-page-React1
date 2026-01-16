"use client"

import { useState } from "react"
import Image from "next/image"
import { Play, Clock, Star, ChevronDown } from "lucide-react"
import { type Episode, type SeasonDetails, getImageUrl } from "@/lib/tmdb"
import { CustomPlayer } from "./custom-player"

interface EpisodeListProps {
  seasons: SeasonDetails[]
  seriesTitle: string
  trailerKey?: string | null
}

export function EpisodeList({ seasons, seriesTitle, trailerKey }: EpisodeListProps) {
  const [selectedSeason, setSelectedSeason] = useState(0)
  const [playingEpisode, setPlayingEpisode] = useState<Episode | null>(null)
  const [isSeasonDropdownOpen, setIsSeasonDropdownOpen] = useState(false)

  const currentSeason = seasons[selectedSeason]

  const formatRuntime = (minutes: number | null) => {
    if (!minutes) return null
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}min` : `${mins}min`
  }

  return (
    <>
      {/* Player Modal */}
      {playingEpisode && trailerKey && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
          <div className="w-full max-w-6xl">
            <CustomPlayer
              videoKey={trailerKey}
              title={`${seriesTitle} - S${playingEpisode.season_number}E${playingEpisode.episode_number}: ${playingEpisode.name}`}
              poster={playingEpisode.still_path ? getImageUrl(playingEpisode.still_path, "original") : undefined}
              onClose={() => setPlayingEpisode(null)}
            />
          </div>
        </div>
      )}

      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header com seletor de temporada */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">Episódios</h2>

            {/* Dropdown de temporadas */}
            {seasons.length > 1 && (
              <div className="relative">
                <button
                  onClick={() => setIsSeasonDropdownOpen(!isSeasonDropdownOpen)}
                  className="flex items-center gap-3 px-5 py-3 bg-muted rounded-xl border border-border hover:border-accent/50 transition-all min-w-[200px] justify-between"
                >
                  <span className="font-medium">{currentSeason?.name || `Temporada ${selectedSeason + 1}`}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${isSeasonDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {isSeasonDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-xl overflow-hidden z-20 animate-in fade-in slide-in-from-top-2 duration-200">
                    {seasons.map((season, index) => (
                      <button
                        key={season.id}
                        onClick={() => {
                          setSelectedSeason(index)
                          setIsSeasonDropdownOpen(false)
                        }}
                        className={`w-full px-5 py-3 text-left hover:bg-muted transition-colors flex items-center justify-between ${
                          index === selectedSeason ? "bg-accent/10 text-accent" : ""
                        }`}
                      >
                        <span>{season.name}</span>
                        <span className="text-sm text-muted-foreground">{season.episodes?.length || 0} ep.</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Lista de episódios */}
          <div className="space-y-4">
            {currentSeason?.episodes?.map((episode) => (
              <button
                key={episode.id}
                onClick={() => setPlayingEpisode(episode)}
                className="w-full group bg-card hover:bg-muted/50 border border-border hover:border-accent/30 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Thumbnail do episódio */}
                  <div className="relative sm:w-[280px] md:w-[320px] flex-shrink-0 aspect-video sm:aspect-auto sm:h-[180px]">
                    {episode.still_path ? (
                      <Image
                        src={getImageUrl(episode.still_path, "w500") || "/placeholder.svg"}
                        alt={episode.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">
                        <Play className="w-12 h-12 text-muted-foreground/30" />
                      </div>
                    )}

                    {/* Overlay de play */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-accent/90 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300">
                        <Play className="w-7 h-7 text-accent-foreground fill-current ml-1" />
                      </div>
                    </div>

                    {/* Badge do episódio */}
                    <div className="absolute top-3 left-3 px-3 py-1 bg-black/70 backdrop-blur-sm rounded-full text-xs font-medium">
                      E{episode.episode_number}
                    </div>
                  </div>

                  {/* Informações do episódio */}
                  <div className="flex-1 p-5 sm:p-6 text-left">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-semibold text-lg group-hover:text-accent transition-colors line-clamp-1">
                        {episode.name}
                      </h3>
                      {episode.vote_average > 0 && (
                        <div className="flex items-center gap-1 text-sm text-muted-foreground flex-shrink-0">
                          <Star className="w-4 h-4 text-accent fill-accent" />
                          <span>{episode.vote_average.toFixed(1)}</span>
                        </div>
                      )}
                    </div>

                    {/* Meta info */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      {episode.air_date && <span>{new Date(episode.air_date).toLocaleDateString("pt-BR")}</span>}
                      {episode.runtime && (
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{formatRuntime(episode.runtime)}</span>
                        </div>
                      )}
                    </div>

                    {/* Sinopse */}
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 sm:line-clamp-3">
                      {episode.overview || "Sinopse não disponível para este episódio."}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Mensagem se não houver episódios */}
          {(!currentSeason?.episodes || currentSeason.episodes.length === 0) && (
            <div className="text-center py-16 text-muted-foreground">
              <Play className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg">Nenhum episódio disponível para esta temporada.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
