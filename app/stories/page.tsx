import { StoriesGrid } from "@/components/stories/stories-grid"
import { StoriesHero } from "@/components/stories/stories-hero"
import { StoriesCategories } from "@/components/stories/stories-categories"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function StoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary font-[family-name:var(--font-space-grotesk)]">
            Handcraft
          </Link>
          <nav className="flex items-center space-x-4">
            <Link
              href="/products"
              className="text-muted-foreground hover:text-foreground font-[family-name:var(--font-dm-sans)]"
            >
              Products
            </Link>
            <Link href="/stories" className="text-foreground font-[family-name:var(--font-dm-sans)]">
              Stories
            </Link>
            <Link href="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <StoriesHero />
      <StoriesCategories />
      <StoriesGrid />
    </div>
  )
}
