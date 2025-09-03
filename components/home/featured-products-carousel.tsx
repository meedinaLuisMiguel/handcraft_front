"use client"

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import Link from "next/link"

const featuredProducts = [
  {
    id: "1",
    name: "Handcrafted Ceramic Bowl",
    price: 85,
    image: "/beautiful-ceramic-bowl-with-earth-tones.jpg",
    artisan: "Maria Rodriguez",
    category: "Ceramics",
    location: "Mexico",
    rating: 4.8,
    reviews: 24,
  },
  {
    id: "2",
    name: "Miyuki Seed Bead Bracelet",
    price: 45,
    image: "/colorful-miyuki-seed-bead-bracelet.jpg",
    artisan: "Yuki Tanaka",
    category: "Miyuki",
    location: "Japan",
    rating: 4.9,
    reviews: 18,
  },
  {
    id: "3",
    name: "Sterling Silver Ring",
    price: 120,
    image: "/handmade-sterling-silver-ring-with-gemstone.jpg",
    artisan: "David Chen",
    category: "Jewelry",
    location: "United States",
    rating: 4.7,
    reviews: 31,
  },
  {
    id: "4",
    name: "Ceramic Vase Set",
    price: 150,
    image: "/set-of-three-ceramic-vases-with-earth-tones.jpg",
    artisan: "Antonio Silva",
    category: "Ceramics",
    location: "Italy",
    rating: 4.9,
    reviews: 42,
  },
  {
    id: "5",
    name: "Woven Wall Hanging",
    price: 95,
    image: "/macrame-wall-hanging-with-natural-fibers.jpg",
    artisan: "Sarah Johnson",
    category: "Textiles",
    location: "United States",
    rating: 4.6,
    reviews: 15,
  },
]

export function FeaturedProductsCarousel() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {featuredProducts.map((product) => (
            <CarouselItem key={product.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
              <Card className="card-hover border-border bg-card">
                <CardContent className="p-0">
                  <div className="aspect-square relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-4 h-4 fill-primary text-primary" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm text-muted-foreground">({product.reviews})</span>
                    </div>
                    <h3 className="font-semibold mb-1 font-[family-name:var(--font-space-grotesk)]">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2 font-[family-name:var(--font-dm-sans)]">
                      by {product.artisan} • {product.location}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">${product.price}</span>
                      <Link href={`/products/${product.id}`}>
                        <Button size="sm" className="btn-hover">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex -left-12 bg-card border-border hover:bg-muted" />
        <CarouselNext className="hidden md:flex -right-12 bg-card border-border hover:bg-muted" />
      </Carousel>
    </div>
  )
}
