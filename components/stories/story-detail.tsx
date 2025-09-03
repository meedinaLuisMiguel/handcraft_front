import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Clock, Calendar, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface StoryDetailProps {
  slug: string
}

export function StoryDetail({ slug }: StoryDetailProps) {
  // Mock story data - in real app, fetch based on slug
  const story = {
    slug,
    title: "Three Generations of Ceramic Mastery",
    category: "Artisan Profiles",
    author: {
      name: "Maria Rodriguez",
      avatar: "/placeholder.svg",
      bio: "Master ceramicist from Oaxaca, Mexico, carrying on her family's 60-year tradition of pottery making.",
    },
    date: "January 15, 2024",
    readTime: "5 min read",
    image: "/beautiful-ceramic-bowl-with-earth-tones.jpg",
    content: `
      <p>In the heart of Oaxaca, Mexico, where the mountains meet the sky and ancient traditions flow like rivers through time, Maria Rodriguez shapes clay with the same gentle precision her grandmother taught her sixty years ago.</p>

      <p>"My abuela used to say that clay remembers everything," Maria tells me as she centers a lump of earth-colored clay on her wheel. "Every touch, every intention, every prayer. When you work with clay, you're not just making a pot—you're continuing a conversation that started long before you were born."</p>

      <h2>A Legacy Born from Earth</h2>

      <p>The Rodriguez family pottery tradition began in 1964 when Maria's grandmother, Esperanza, started selling her ceramic bowls at the local market. What began as a way to supplement the family income has evolved into a celebrated art form that bridges generations and cultures.</p>

      <p>"Esperanza taught my mother, my mother taught me, and now I'm teaching my daughter," Maria explains, her hands never pausing in their rhythmic dance with the clay. "Each generation adds something new while keeping the heart of the tradition alive."</p>

      <h2>The Sacred Process</h2>

      <p>Every piece begins with clay sourced from the same hillside that Esperanza discovered decades ago. The earth here has a particular quality—rich in minerals, with just the right plasticity for hand-building and wheel throwing.</p>

      <p>"We dig the clay ourselves, prepare it ourselves, fire it ourselves," Maria says. "This connection to every step of the process is what makes each piece unique. You can't get this from a factory."</p>

      <p>The glazes, too, are mixed from traditional recipes passed down through the family. The signature blue that adorns many of Maria's pieces comes from a combination of local minerals and techniques that took her grandmother years to perfect.</p>

      <h2>Modern Interpretations of Ancient Wisdom</h2>

      <p>While Maria honors traditional methods, she's not afraid to innovate. Her contemporary designs blend classical Oaxacan motifs with modern functionality, creating pieces that feel both timeless and fresh.</p>

      <p>"Tradition doesn't mean staying exactly the same," she reflects. "It means understanding the spirit of what came before and finding ways to keep that spirit alive in today's world."</p>

      <p>Her daughter, Sofia, is already showing promise at the wheel, though she brings her own perspective to the craft. "She sees things I don't see," Maria smiles. "That's how it should be. Each generation must find their own voice within the tradition."</p>

      <h2>The Future of the Craft</h2>

      <p>As we talk, Maria's hands continue their work, shaping what will become a serving bowl for a family somewhere in the world. The piece will carry with it not just the skill of its maker, but the accumulated wisdom of three generations of women who understood that working with clay is about more than making objects—it's about connecting with something eternal.</p>

      <p>"When someone uses one of my bowls," Maria says, "they're not just holding ceramic. They're holding a piece of our story, our culture, our love. That's what makes handmade special. It carries the maker's heart."</p>
    `,
  }

  return (
    <article className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Badge className="mb-4">{story.category}</Badge>
        <h1 className="text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)] text-balance">
          {story.title}
        </h1>

        {/* Author and Meta */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src={story.author.avatar || "/placeholder.svg"} alt={story.author.name} />
              <AvatarFallback>{story.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium font-[family-name:var(--font-space-grotesk)]">{story.author.name}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span className="font-[family-name:var(--font-dm-sans)]">{story.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span className="font-[family-name:var(--font-dm-sans)]">{story.readTime}</span>
                </div>
              </div>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Featured Image */}
      <div className="aspect-[16/9] relative overflow-hidden rounded-lg mb-8">
        <Image src={story.image || "/placeholder.svg"} alt={story.title} fill className="object-cover" />
      </div>

      {/* Content */}
      <div
        className="prose prose-lg max-w-none font-[family-name:var(--font-dm-sans)] prose-headings:font-[family-name:var(--font-space-grotesk)] prose-headings:text-foreground prose-p:text-foreground prose-p:leading-relaxed"
        dangerouslySetInnerHTML={{ __html: story.content }}
      />

      {/* Author Bio */}
      <div className="mt-12 p-6 bg-muted rounded-lg">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={story.author.avatar || "/placeholder.svg"} alt={story.author.name} />
            <AvatarFallback>{story.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-bold mb-2 font-[family-name:var(--font-space-grotesk)]">About {story.author.name}</h3>
            <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">{story.author.bio}</p>
          </div>
        </div>
      </div>
    </article>
  )
}
