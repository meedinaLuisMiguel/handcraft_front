import { StoriesGrid } from "@/components/stories/stories-grid"
import { StoriesHero } from "@/components/stories/stories-hero"
import { StoriesCategories } from "@/components/stories/stories-categories"
import { Header } from "@/components/layout/header"

export default function StoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <StoriesHero />
      <StoriesCategories />
      <StoriesGrid />
    </div>
  )
}
