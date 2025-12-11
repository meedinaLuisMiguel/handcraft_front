import { StoryCard } from "./story-card"

const stories = [
  {
    slug: "maria-ceramic-legacy",
    title: "Tres generaciones de maestría en cerámica",
    excerpt:
      "Maria Rodriguez comparte cómo las técnicas de su abuela en Oaxaca continúan inspirando su trabajo contemporáneo en cerámica.",
    category: "Perfiles de Artesanos",
    author: "Maria Rodriguez",
    date: "15 de enero de 2024",
    readTime: "5 min de lectura",
    image: "/beautiful-ceramic-bowl-with-earth-tones.jpg",
    featured: true,
  },
  {
    slug: "miyuki-beading-tradition",
    title: "El arte antiguo del abalorio Miyuki",
    excerpt: "Explorando la tradición japonesa centenaria del tejido con cuentas y sus interpretaciones modernas.",
    category: "Herencia Cultural",
    author: "Yuki Tanaka",
    date: "12 de enero de 2024",
    readTime: "7 min de lectura",
    image: "/colorful-miyuki-seed-bead-bracelet.jpg",
    featured: false,
  },
  {
    slug: "sustainable-ceramics",
    title: "Creando belleza con arcilla local",
    excerpt:
      "Cómo los artesanos están adoptando prácticas sostenibles al usar materiales locales y métodos tradicionales de cocción.",
    category: "Sostenibilidad",
    author: "David Chen",
    date: "10 de enero de 2024",
    readTime: "4 min de lectura",
    image: "/set-of-three-ceramic-vases-with-earth-tones.jpg",
    featured: false,
  },
  {
    slug: "silver-smithing-techniques",
    title: "El arte meditativo de la platería",
    excerpt: "Detrás de escena con la maestra platera Elena Vasquez mientras transforma metal en arte usable.",
    category: "Técnicas Artesanales",
    author: "Elena Vasquez",
    date: "8 de enero de 2024",
    readTime: "6 min de lectura",
    image: "/handmade-sterling-silver-ring-with-gemstone.jpg",
    featured: false,
  },
  {
    slug: "textile-weaving-heritage",
    title: "Tejiendo historias en tela",
    excerpt: "La importancia cultural de los patrones de tejido tradicionales y cómo preservan el conocimiento ancestral.",
    category: "Herencia Cultural",
    author: "Sarah Johnson",
    date: "5 de enero de 2024",
    readTime: "8 min de lectura",
    image: "/macrame-wall-hanging-with-natural-fibers.jpg",
    featured: false,
  },
  {
    slug: "workshop-life",
    title: "Un día en el taller del artesano",
    excerpt: "Adéntrate en los espacios creativos donde ocurre la magia, desde los preparativos matutinos hasta las reflexiones nocturnas.",
    category: "Detrás de Escena",
    author: "Varios Artesanos",
    date: "3 de enero de 2024",
    readTime: "10 min de lectura",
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
        {/* Todas las historias */}
        {featuredStory && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 font-[family-name:var(--font-space-grotesk)]">Todas las historias</h2>
            <StoryCard story={featuredStory} featured />
          </div>
        )}

        {/* Regular Stories Grid */}
        <div>
          <h2 className="text-2xl font-bold mb-8 font-[family-name:var(--font-space-grotesk)]">Últimas historias</h2>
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
