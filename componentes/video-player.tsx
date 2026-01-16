"use client"

import { useState } from "react"
import { Play } from "lucide-react"

interface VideoPlayerProps {
  videoKey: string
  title: string
}

export function VideoPlayer({ videoKey, title }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted">
      {isPlaying ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(https://img.youtube.com/vi/${videoKey}/maxresdefault.jpg)`,
            }}
          >
            <div className="absolute inset-0 bg-background/40" />
          </div>
          <button
            onClick={() => setIsPlaying(true)}
            className="absolute inset-0 flex items-center justify-center group"
            aria-label="Reproduzir trailer"
          >
            <div className="w-20 h-20 flex items-center justify-center rounded-full bg-accent text-accent-foreground shadow-2xl shadow-accent/30 group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 fill-current ml-1" />
            </div>
          </button>
        </>
      )}
    </div>
  )
}
