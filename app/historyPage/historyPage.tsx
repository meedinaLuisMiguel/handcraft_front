import { Header } from "@/components/layout/header"
import { StoriesHero } from "@/components/stories/stories-hero"
import { StoriesCategories } from "@/components/stories/stories-categories"
import { StoriesGrid } from "@/components/stories/stories-grid"
import { Footer } from "@/components/layout/footer"

export default function StoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <StoriesHero />
        <div className="container mx-auto px-4 py-12">
          <StoriesCategories />
          <StoriesGrid />
        </div>
      </div>
      <Footer />
    </div>
  )
}
