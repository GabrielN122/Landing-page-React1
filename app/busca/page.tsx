import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SearchPageContent } from "@/components/search-page-content"
import { RowSkeleton } from "@/components/loading-skeleton"

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams
  const query = params.q || ""

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-24 min-h-[80vh]">
        <Suspense fallback={<RowSkeleton />}>
          <SearchPageContent query={query} />
        </Suspense>
      </div>
      <Footer />
    </main>
  )
}
