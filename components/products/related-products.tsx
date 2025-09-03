import { ProductCard } from "./product-card"

const relatedProducts = [
  {
    id: "2",
    name: "Ceramic Dinner Plate",
    price: 65,
    image: "/handmade-ceramic-dinner-plate-with-blue-glaze.jpg",
    artisan: "Maria Rodriguez",
    category: "Ceramics",
    location: "Mexico",
    rating: 4.7,
    reviews: 18,
  },
  {
    id: "3",
    name: "Ceramic Mug Set",
    price: 95,
    image: "/set-of-ceramic-mugs-with-blue-glaze.jpg",
    artisan: "Maria Rodriguez",
    category: "Ceramics",
    location: "Mexico",
    rating: 4.9,
    reviews: 31,
  },
  {
    id: "4",
    name: "Decorative Ceramic Vase",
    price: 120,
    image: "/tall-ceramic-vase-with-blue-and-white-pattern.jpg",
    artisan: "Carlos Mendez",
    category: "Ceramics",
    location: "Mexico",
    rating: 4.6,
    reviews: 15,
  },
]

export function RelatedProducts() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)]">More from this Artisan</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
