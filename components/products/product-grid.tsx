"use client"

import { ProductCard } from "./product-card"

// Mock product data
const mockProducts = [
  {
    id: "1",
    name: "Handcrafted Ceramic Bowl",
    price: 85,
    image: "/handmade-ceramic-bowl-with-blue-glaze.jpg",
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
    name: "Woven Wall Hanging",
    price: 95,
    image: "/macrame-wall-hanging-with-natural-fibers.jpg",
    artisan: "Sarah Johnson",
    category: "Textiles",
    location: "United States",
    rating: 4.6,
    reviews: 15,
  },
  {
    id: "5",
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
    id: "6",
    name: "Miyuki Earrings",
    price: 35,
    image: "/delicate-miyuki-bead-earrings-in-pastel-colors.jpg",
    artisan: "Hiroshi Sato",
    category: "Miyuki",
    location: "Japan",
    rating: 4.8,
    reviews: 22,
  },
]

export function ProductGrid() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
          Showing {mockProducts.length} products
        </p>
        <select className="border border-border rounded-md px-3 py-2 text-sm font-[family-name:var(--font-dm-sans)]">
          <option>Sort by: Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Newest First</option>
          <option>Most Popular</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
