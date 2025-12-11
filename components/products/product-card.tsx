import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin } from "lucide-react"

interface Product {
  id: string
  name: string
  price: number
  image: string
  artisan: string
  category: string
  location: string
  rating: number
  reviews: number
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    // CORRECCIÓN: Apuntar a la ruta en español
    <Link href={`/productos/${product.id}`}>
      <Card className="group hover:shadow-lg transition-shadow duration-200 cursor-pointer">
        <div className="aspect-square relative overflow-hidden rounded-t-lg">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
          />
          <Badge className="absolute top-2 left-2 bg-secondary text-secondary-foreground">{product.category}</Badge>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 font-[family-name:var(--font-space-grotesk)] line-clamp-1">
            {product.name}
          </h3>
          <p className="text-muted-foreground text-sm mb-2 font-[family-name:var(--font-dm-sans)]">
            por {product.artisan}
          </p>
          <div className="flex items-center gap-1 mb-2">
            <MapPin className="w-3 h-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              {product.location}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-[family-name:var(--font-dm-sans)]">{product.rating}</span>
              <span className="text-xs text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                ({product.reviews})
              </span>
            </div>
            <span className="font-bold text-lg text-primary font-[family-name:var(--font-space-grotesk)]">
              ${product.price.toLocaleString("es-CO")}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}