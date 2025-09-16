"use client"

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import Link from "next/link"

const featuredProducts = [
  {
    id: "1",
    name: "Tazón de Cerámica Artesanal",
    price: 340000,
    image: "/beautiful-ceramic-bowl-with-earth-tones.jpg",
    artisan: "María Rodríguez",
    category: "Cerámicas",
    location: "Ráquira, Boyacá",
    rating: 4.8,
    reviews: 24,
  },
  {
    id: "2",
    name: "Pulsera de Cuentas Miyuki",
    price: 180000,
    image: "/colorful-miyuki-seed-bead-bracelet.jpg",
    artisan: "Ana Lucía Gómez",
    category: "Miyuki",
    location: "Medellín, Antioquia",
    rating: 4.9,
    reviews: 18,
  },
  {
    id: "3",
    name: "Anillo de Plata Sterling",
    price: 480000,
    image: "/handmade-sterling-silver-ring-with-gemstone.jpg",
    artisan: "Carlos Mendoza",
    category: "Joyería",
    location: "Mompox, Bolívar",
    rating: 4.7,
    reviews: 31,
  },
  {
    id: "4",
    name: "Set de Jarrones Cerámicos",
    price: 600000,
    image: "/set-of-three-ceramic-vases-with-earth-tones.jpg",
    artisan: "Antonio Silva",
    category: "Cerámicas",
    location: "La Chamba, Tolima",
    rating: 4.9,
    reviews: 42,
  },
  {
    id: "5",
    name: "Tapiz Tejido de Pared",
    price: 380000,
    image: "/macrame-wall-hanging-with-natural-fibers.jpg",
    artisan: "Isabel Vargas",
    category: "Textiles",
    location: "Guacamayas, Boyacá",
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
                      por {product.artisan} • {product.location}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">
                        ${product.price.toLocaleString("es-CO")} COP
                      </span>
                      <Link href={`/productos/${product.id}`}>
                        <Button size="sm" className="btn-hover">
                          Ver Detalles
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
