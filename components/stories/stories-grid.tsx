import { StoryCard } from "./story-card"

const stories = [
  {
    slug: "maria-ceramic-legacy",
    title: "Three Generations of Ceramic Mastery",
    excerpt:
      "Maria Rodriguez shares how her grandmother's techniques from Oaxaca continue to inspire her contemporary ceramic work.",
    category: "Artisan Profiles",
    author: "Maria Rodriguez",
    date: "January 15, 2024",
    readTime: "5 min read",
    image: "/beautiful-ceramic-bowl-with-earth-tones.jpg",
    featured: true,
  },
  {
    slug: "miyuki-beading-tradition",
    title: "The Ancient Art of Miyuki Beadwork",
    excerpt: "Exploring the centuries-old Japanese tradition of seed bead weaving and its modern interpretations.",
    category: "Cultural Heritage",
    author: "Yuki Tanaka",
    date: "January 12, 2024",
    readTime: "7 min read",
    image: "/colorful-miyuki-seed-bead-bracelet.jpg",
    featured: false,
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
    featured: false,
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
    featured: false,
  },
  {
    slug: "textile-weaving-heritage",
    title: "Weaving Stories into Fabric",
    excerpt: "The cultural significance of traditional weaving patterns and how they preserve ancestral knowledge.",
    category: "Cultural Heritage",
    author: "Sarah Johnson",
    date: "January 5, 2024",
    readTime: "8 min read",
    image: "/macrame-wall-hanging-with-natural-fibers.jpg",
    featured: false,
  },
  {
    slug: "workshop-life",
    title: "A Day in the Artisan's Workshop",
    excerpt: "Step inside the creative spaces where magic happens, from dawn preparations to evening reflections.",
    category: "Behind the Scenes",
    author: "Multiple Artisans",
    date: "January 3, 2024",
    readTime: "10 min read",
    image: "/placeholder.svg?height=400&width=600",
    featured: false,
  },
]

export function StoriesGrid() {
  const featuredStory = stories.find((story) => story.featured)
  const regularStories = stories.filter((story) => !story.featured)

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Featured Story */}
        {featuredStory && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 font-[family-name:var(--font-space-grotesk)]">Featured Story</h2>
            <StoryCard story={featuredStory} featured />
          </div>
        )}

        {/* Regular Stories Grid */}
        <div>
          <h2 className="text-2xl font-bold mb-8 font-[family-name:var(--font-space-grotesk)]">Latest Stories</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularStories.map((story) => (
              <StoryCard key={story.slug} story={story} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
