import { StoryDetail } from "@/components/stories/story-detail"
import { RelatedStories } from "@/components/stories/related-stories"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

interface StoryPageProps {
  params: {
    slug: string
  }
}

export default function StoryPage({ params }: StoryPageProps) {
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

      <div className="container mx-auto px-4 py-8">
        <Link href="/stories" className="inline-flex items-center text-primary hover:underline mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Stories
        </Link>

        <StoryDetail slug={params.slug} />

        <div className="mt-16">
          <RelatedStories />
        </div>
      </div>
    </div>
  )
}
