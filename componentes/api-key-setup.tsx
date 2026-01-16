import { Film, Key, ExternalLink } from "lucide-react"

export function ApiKeySetup() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 mb-6">
            <Film className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Cineverse</h1>
          <p className="text-muted-foreground">Configure sua API do TMDB para começar</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-xl bg-accent/10">
              <Key className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Chave de API necessária</h3>
              <p className="text-sm text-muted-foreground">
                Para exibir filmes e séries, você precisa adicionar sua chave de API do TMDB.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-sm">Como configurar:</h4>
            <ol className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent text-xs font-medium flex items-center justify-center">
                  1
                </span>
                <span>
                  Crie uma conta em{" "}
                  <a
                    href="https://www.themoviedb.org/signup"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline inline-flex items-center gap-1"
                  >
                    themoviedb.org
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent text-xs font-medium flex items-center justify-center">
                  2
                </span>
                <span>
                  Vá em{" "}
                  <a
                    href="https://www.themoviedb.org/settings/api"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline inline-flex items-center gap-1"
                  >
                    Settings → API
                    <ExternalLink className="w-3 h-3" />
                  </a>{" "}
                  e gere uma chave
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent text-xs font-medium flex items-center justify-center">
                  3
                </span>
                <span>
                  No painel lateral, clique em <strong className="text-foreground">Vars</strong> e adicione:
                </span>
              </li>
            </ol>

            <div className="bg-muted rounded-xl p-4 font-mono text-sm">
              <span className="text-accent">TMDB_API_KEY</span>
              <span className="text-muted-foreground">=</span>
              <span className="text-foreground">sua_chave_aqui</span>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Dados fornecidos por{" "}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            The Movie Database (TMDB)
          </a>
        </p>
      </div>
    </main>
  )
}
