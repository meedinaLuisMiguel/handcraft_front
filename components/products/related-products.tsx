import { ProductCard } from "./product-card"

const relatedProducts = [
  {
    id: "2",
    name: "Plato de Cerámica para Cena",
    price: 260000,
    image: "/handmade-ceramic-dinner-plate-with-blue-glaze.jpg",
    artisan: "María Rodríguez",
    category: "Cerámicas",
    location: "Ráquira, Boyacá",
    rating: 4.7,
    reviews: 18,
  },
  {
    id: "3",
    name: "Set de Tazas de Cerámica",
    price: 380000,
    image: "/set-of-ceramic-mugs-with-blue-glaze.jpg",
    artisan: "María Rodríguez",
    category: "Cerámicas",
    location: "Ráquira, Boyacá",
    rating: 4.9,
    reviews: 31,
  },
  {
    id: "4",
    name: "Jarrón Decorativo de Cerámica",
    price: 480000,
    image: "/tall-ceramic-vase-with-blue-and-white-pattern.jpg",
    artisan: "Carlos Méndez",
    category: "Cerámicas",
    location: "La Chamba, Tolima",
    rating: 4.6,
    reviews: 15,
  },
]

export function RelatedProducts() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)]">Más de este Artesano</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
