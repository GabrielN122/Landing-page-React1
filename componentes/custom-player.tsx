"use client"

import type React from "react"

import { useState, useRef, useEffect, useCallback } from "react"
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  SkipBack,
  SkipForward,
  Languages,
  Settings,
  X,
  Subtitles,
} from "lucide-react"

interface CustomPlayerProps {
  videoKey: string
  title: string
  poster?: string
  onClose?: () => void
}

export function CustomPlayer({ videoKey, title, poster, onClose }: CustomPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [showSettings, setShowSettings] = useState(false)
  const [showLanguages, setShowLanguages] = useState(false)
  const [selectedQuality, setSelectedQuality] = useState("1080p")
  const [selectedSubtitle, setSelectedSubtitle] = useState("Português")

  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)

  // Simulated video source (in production, this would be actual video)
  const videoSrc = `https://www.youtube.com/embed/${videoKey}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1`

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleMouseMove = useCallback(() => {
    setShowControls(true)
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current)
    }
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false)
      }, 3000)
    }
  }, [isPlaying])

  const toggleFullscreen = async () => {
    if (!containerRef.current) return

    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen()
      setIsFullscreen(true)
    } else {
      await document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current) return
    const rect = progressBarRef.current.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    setProgress(percent * 100)
    setCurrentTime(percent * duration)
  }

  const skip = (seconds: number) => {
    const newTime = Math.max(0, Math.min(duration, currentTime + seconds))
    setCurrentTime(newTime)
    setProgress((newTime / duration) * 100)
  }

  useEffect(() => {
    // Simular progresso do vídeo
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + 1
          if (newTime >= duration) {
            setIsPlaying(false)
            return duration
          }
          setProgress((newTime / duration) * 100)
          return newTime
        })
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [isPlaying, duration])

  useEffect(() => {
    // Simular duração do vídeo (em produção, seria obtido do vídeo real)
    setDuration(120 * 60) // 2 horas
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case " ":
        case "k":
          e.preventDefault()
          setIsPlaying(!isPlaying)
          break
        case "ArrowLeft":
          skip(-10)
          break
        case "ArrowRight":
          skip(10)
          break
        case "m":
          setIsMuted(!isMuted)
          break
        case "f":
          toggleFullscreen()
          break
        case "Escape":
          if (onClose) onClose()
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isPlaying, isMuted, onClose])

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden group"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      {/* Video/Iframe Background */}
      {isPlaying ? (
        <iframe
          src={videoSrc}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: poster
              ? `url(${poster})`
              : `url(https://img.youtube.com/vi/${videoKey}/maxresdefault.jpg)`,
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
      )}

      {/* Controls Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 transition-opacity duration-300 ${
          showControls || !isPlaying ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-4 md:p-6 flex items-center justify-between">
          <h2 className="text-lg md:text-xl font-semibold text-white truncate pr-4">{title}</h2>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Fechar player"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          )}
        </div>

        {/* Center Play Button */}
        {!isPlaying && (
          <button
            onClick={() => setIsPlaying(true)}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-full bg-accent text-accent-foreground shadow-2xl shadow-accent/30 hover:scale-110 transition-transform"
            aria-label="Reproduzir"
          >
            <Play className="w-10 h-10 md:w-12 md:h-12 fill-current ml-1" />
          </button>
        )}

        {/* Skip Buttons */}
        {isPlaying && showControls && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-8 md:gap-16">
            <button
              onClick={() => skip(-10)}
              className="p-3 md:p-4 rounded-full bg-white/10 hover:bg-white/20 transition-all hover:scale-110"
              aria-label="Voltar 10 segundos"
            >
              <SkipBack className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-4 md:p-5 rounded-full bg-white/20 hover:bg-white/30 transition-all hover:scale-110"
              aria-label={isPlaying ? "Pausar" : "Reproduzir"}
            >
              {isPlaying ? (
                <Pause className="w-8 h-8 md:w-10 md:h-10 text-white fill-white" />
              ) : (
                <Play className="w-8 h-8 md:w-10 md:h-10 text-white fill-white ml-1" />
              )}
            </button>
            <button
              onClick={() => skip(10)}
              className="p-3 md:p-4 rounded-full bg-white/10 hover:bg-white/20 transition-all hover:scale-110"
              aria-label="Avançar 10 segundos"
            >
              <SkipForward className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </button>
          </div>
        )}

        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 space-y-3">
          {/* Progress Bar */}
          <div
            ref={progressBarRef}
            className="relative h-1 bg-white/30 rounded-full cursor-pointer group/progress"
            onClick={handleProgressClick}
          >
            <div
              className="absolute top-0 left-0 h-full bg-accent rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 bg-accent rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity shadow-lg"
              style={{ left: `${progress}%`, transform: "translate(-50%, -50%)" }}
            />
          </div>

          {/* Controls Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-4">
              {/* Play/Pause */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
                aria-label={isPlaying ? "Pausar" : "Reproduzir"}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 md:w-6 md:h-6 text-white fill-white" />
                ) : (
                  <Play className="w-5 h-5 md:w-6 md:h-6 text-white fill-white" />
                )}
              </button>

              {/* Skip Back */}
              <button
                onClick={() => skip(-10)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors hidden sm:block"
                aria-label="Voltar 10 segundos"
              >
                <SkipBack className="w-5 h-5 text-white" />
              </button>

              {/* Skip Forward */}
              <button
                onClick={() => skip(10)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors hidden sm:block"
                aria-label="Avançar 10 segundos"
              >
                <SkipForward className="w-5 h-5 text-white" />
              </button>

              {/* Volume */}
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
                aria-label={isMuted ? "Ativar som" : "Silenciar"}
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5 md:w-6 md:h-6 text-white" />
                ) : (
                  <Volume2 className="w-5 h-5 md:w-6 md:h-6 text-white" />
                )}
              </button>

              {/* Time */}
              <span className="text-xs md:text-sm text-white/80 tabular-nums">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center gap-1 md:gap-2">
              {/* Languages/Subtitles */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowLanguages(!showLanguages)
                    setShowSettings(false)
                  }}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                  aria-label="Idiomas e legendas"
                >
                  <Languages className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </button>
                {showLanguages && (
                  <div className="absolute bottom-full right-0 mb-2 bg-background/95 backdrop-blur-xl rounded-xl p-4 min-w-[200px] shadow-2xl border border-white/10">
                    <div className="mb-4">
                      <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Áudio</p>
                      {["Português", "Inglês", "Espanhol"].map((lang) => (
                        <button
                          key={lang}
                          onClick={() => setSelectedSubtitle(lang)}
                          className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                            selectedSubtitle === lang
                              ? "bg-accent text-accent-foreground"
                              : "hover:bg-white/10 text-foreground"
                          }`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Legendas</p>
                      {["Desativado", "Português", "Inglês"].map((sub) => (
                        <button
                          key={sub}
                          className="block w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-white/10 text-foreground transition-colors"
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Subtitles */}
              <button
                className="p-2 rounded-full hover:bg-white/10 transition-colors hidden sm:block"
                aria-label="Legendas"
              >
                <Subtitles className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </button>

              {/* Settings */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowSettings(!showSettings)
                    setShowLanguages(false)
                  }}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                  aria-label="Configurações"
                >
                  <Settings className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </button>
                {showSettings && (
                  <div className="absolute bottom-full right-0 mb-2 bg-background/95 backdrop-blur-xl rounded-xl p-4 min-w-[160px] shadow-2xl border border-white/10">
                    <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Qualidade</p>
                    {["Auto", "1080p", "720p", "480p"].map((quality) => (
                      <button
                        key={quality}
                        onClick={() => setSelectedQuality(quality)}
                        className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedQuality === quality
                            ? "bg-accent text-accent-foreground"
                            : "hover:bg-white/10 text-foreground"
                        }`}
                      >
                        {quality}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Fullscreen */}
              <button
                onClick={toggleFullscreen}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
                aria-label={isFullscreen ? "Sair da tela cheia" : "Tela cheia"}
              >
                {isFullscreen ? (
                  <Minimize className="w-5 h-5 md:w-6 md:h-6 text-white" />
                ) : (
                  <Maximize className="w-5 h-5 md:w-6 md:h-6 text-white" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
