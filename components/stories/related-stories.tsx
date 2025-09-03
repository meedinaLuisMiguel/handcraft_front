import { StoryCard } from "./story-card"

const relatedStories = [
  {
    slug: "miyuki-beading-tradition",
    title: "The Ancient Art of Miyuki Beadwork",
    excerpt: "Exploring the centuries-old Japanese tradition of seed bead weaving and its modern interpretations.",
    category: "Cultural Heritage",
    author: "Yuki Tanaka",
    date: "January 12, 2024",
    readTime: "7 min read",
    image: "/colorful-miyuki-seed-bead-bracelet.jpg",
  },
  {
    slug: "sustainable-ceramics",
    title: "Creating Beauty from Local Clay",
    excerpt:
      "How artisans are embracing sustainable practices by using locally sourced materials and traditional firing methods.",
    category: "Sustainability",
    author: "David Chen",
    date: "January 10, 2024",
    readTime: "4 min read",
    image: "/set-of-three-ceramic-vases-with-earth-tones.jpg",
  },
  {
    slug: "silver-smithing-techniques",
    title: "The Meditative Art of Silver Smithing",
    excerpt: "Behind the scenes with master silversmith Elena Vasquez as she transforms raw metal into wearable art.",
    category: "Craft Techniques",
    author: "Elena Vasquez",
    date: "January 8, 2024",
    readTime: "6 min read",
    image: "/handmade-sterling-silver-ring-with-gemstone.jpg",
  },
]

export function RelatedStories() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)]">
        More Stories You Might Enjoy
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedStories.map((story) => (
          <StoryCard key={story.slug} story={story} />
        ))}
      </div>
    </div>
  )
}
