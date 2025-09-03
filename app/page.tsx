import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-primary font-[family-name:var(--font-space-grotesk)]">Handcraft</h1>
          </div>
          <nav className="flex items-center space-x-4">
            <Link
              href="/products"
              className="text-muted-foreground hover:text-foreground font-[family-name:var(--font-dm-sans)]"
            >
              Products
            </Link>
            <Link
              href="/stories"
              className="text-muted-foreground hover:text-foreground font-[family-name:var(--font-dm-sans)]"
            >
              Stories
            </Link>
            <Link
              href="/contact"
              className="text-muted-foreground hover:text-foreground font-[family-name:var(--font-dm-sans)]"
            >
              Contact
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

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="text-5xl font-bold mb-6 text-foreground font-[family-name:var(--font-space-grotesk)]">
            Discover Unique Handcrafted Treasures
          </h2>
          <p className="text-xl text-muted-foreground mb-8 font-[family-name:var(--font-dm-sans)]">
            Connect with talented artisans and explore authentic handmade ceramics, miyuki beadwork, and more. Every
            piece tells a story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register?type=customer">
              <Button size="lg" className="w-full sm:w-auto">
                Start Shopping
              </Button>
            </Link>
            <Link href="/register?type=seller">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Become a Seller
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">
              Featured Handcrafts
            </h3>
            <p className="text-lg text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              Discover exceptional pieces from our talented artisan community
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="aspect-square relative overflow-hidden rounded-lg mb-4 bg-muted">
                <img
                  src="/beautiful-ceramic-bowl-with-earth-tones.jpg"
                  alt="Featured ceramic work"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">Ceramics</h4>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Handcrafted pottery and ceramic art
              </p>
            </div>
            <div className="text-center">
              <div className="aspect-square relative overflow-hidden rounded-lg mb-4 bg-muted">
                <img
                  src="/colorful-miyuki-seed-bead-bracelet.jpg"
                  alt="Featured miyuki work"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">Miyuki Beadwork</h4>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Intricate Japanese seed bead creations
              </p>
            </div>
            <div className="text-center">
              <div className="aspect-square relative overflow-hidden rounded-lg mb-4 bg-muted">
                <img
                  src="/handmade-sterling-silver-ring-with-gemstone.jpg"
                  alt="Featured jewelry"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">Jewelry</h4>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Unique handcrafted jewelry pieces
              </p>
            </div>
          </div>
          <div className="text-center">
            <Link href="/products">
              <Button size="lg">Explore All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stories Section */}
      <section className="py-16 px-4 bg-muted">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">
              Stories Behind the Craft
            </h3>
            <p className="text-lg text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              Discover the rich histories and personal journeys of our artisans
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="overflow-hidden">
              <div className="aspect-[4/3] relative">
                <img
                  src="/beautiful-ceramic-bowl-with-earth-tones.jpg"
                  alt="Maria's ceramic story"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h4 className="font-bold mb-2 font-[family-name:var(--font-space-grotesk)]">
                  Three Generations of Ceramic Mastery
                </h4>
                <p className="text-muted-foreground mb-4 font-[family-name:var(--font-dm-sans)]">
                  Maria Rodriguez shares how her grandmother's techniques from Oaxaca continue to inspire her
                  contemporary ceramic work.
                </p>
                <Link
                  href="/stories/maria-ceramic-legacy"
                  className="text-primary hover:underline font-[family-name:var(--font-dm-sans)]"
                >
                  Read her story →
                </Link>
              </CardContent>
            </Card>
            <Card className="overflow-hidden">
              <div className="aspect-[4/3] relative">
                <img
                  src="/colorful-miyuki-seed-bead-bracelet.jpg"
                  alt="Miyuki tradition story"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h4 className="font-bold mb-2 font-[family-name:var(--font-space-grotesk)]">
                  The Ancient Art of Miyuki Beadwork
                </h4>
                <p className="text-muted-foreground mb-4 font-[family-name:var(--font-dm-sans)]">
                  Exploring the centuries-old Japanese tradition of seed bead weaving and its modern interpretations.
                </p>
                <Link
                  href="/stories/miyuki-beading-tradition"
                  className="text-primary hover:underline font-[family-name:var(--font-dm-sans)]"
                >
                  Discover the tradition →
                </Link>
              </CardContent>
            </Card>
          </div>
          <div className="text-center">
            <Link href="/stories">
              <Button size="lg" variant="outline" className="bg-background">
                Read All Stories
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 font-[family-name:var(--font-space-grotesk)]">
            Why Choose Handcraft?
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Authentic Stories</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-[family-name:var(--font-dm-sans)]">
                  Every product comes with the artisan's story, connecting you to the hands that crafted it.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Direct Connection</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-[family-name:var(--font-dm-sans)]">
                  Communicate directly with artisans to learn about their craft and request custom pieces.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Quality Craftsmanship</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-[family-name:var(--font-dm-sans)]">
                  Discover unique, high-quality handmade items you won't find anywhere else.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
