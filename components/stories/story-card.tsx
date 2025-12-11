import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, User } from "lucide-react"

interface Story {
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  readTime: string
  image: string
  featured?: boolean
}

interface StoryCardProps {
  story: Story
  featured?: boolean
}

export function StoryCard({ story, featured = false }: StoryCardProps) {
  // CORRECCIÓN: Enlaces apuntando a /historias en lugar de /stories
  if (featured) {
    return (
      <Link href={`/historias/${story.slug}`}>
        <Card className="group hover:shadow-lg transition-shadow duration-200 cursor-pointer overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="aspect-[4/3] lg:aspect-auto relative overflow-hidden">
              <Image
                src={story.image || "/placeholder.svg"}
                alt={story.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </div>
            <CardContent className="p-8 flex flex-col justify-center">
              <Badge className="w-fit mb-4">{story.category}</Badge>
              <h3 className="text-3xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)] group-hover:text-primary transition-colors">
                {story.title}
              </h3>
              <p className="text-muted-foreground mb-6 font-[family-name:var(--font-dm-sans)] text-lg leading-relaxed">
                {story.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span className="font-[family-name:var(--font-dm-sans)]">{story.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span className="font-[family-name:var(--font-dm-sans)]">{story.readTime}</span>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      </Link>
    )
  }

  return (
    <Link href={`/historias/${story.slug}`}>
      <Card className="group hover:shadow-lg transition-shadow duration-200 cursor-pointer overflow-hidden">
        <div className="aspect-[4/3] relative overflow-hidden">
          <Image
            src={story.image || "/placeholder.svg"}
            alt={story.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
          />
          <Badge className="absolute top-4 left-4 bg-background/90 text-foreground">{story.category}</Badge>
        </div>
        <CardContent className="p-6">
          <h3 className="text-xl font-bold mb-3 font-[family-name:var(--font-space-grotesk)] group-hover:text-primary transition-colors line-clamp-2">
            {story.title}
          </h3>
          <p className="text-muted-foreground mb-4 font-[family-name:var(--font-dm-sans)] line-clamp-3">
            {story.excerpt}
          </p>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              <span className="font-[family-name:var(--font-dm-sans)]">{story.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span className="font-[family-name:var(--font-dm-sans)]">{story.readTime}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}