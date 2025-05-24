import { MainLayout } from "@/components/main-layout"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { SearchDoctors } from "@/components/search-doctors"

export default function SearchPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">Search</h1>
          <p className="text-gray-600">Find healthcare providers, specialists, and services.</p>
          <SearchDoctors />
        </div>
      </AnimatedPageTransition>
    </MainLayout>
  )
}
