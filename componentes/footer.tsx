import { Film, Github, Twitter } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-accent/10">
                <Film className="w-5 h-5 text-accent" />
              </div>
              <span className="text-lg font-semibold">Cineverse</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Descubra os melhores filmes e séries. Explore avaliações, sinopses e muito mais em uma interface elegante
              e intuitiva.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/filmes" className="hover:text-foreground transition-colors">
                  Filmes
                </Link>
              </li>
              <li>
                <Link href="/series" className="hover:text-foreground transition-colors">
                  Séries
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Social</h4>
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 rounded-lg bg-muted hover:bg-border transition-colors" aria-label="Github">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-muted hover:bg-border transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© 2026 Cineverse. Todos os direitos reservados.</p>
          <p>
            Dados fornecidos por{" "}
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              TMDB
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
