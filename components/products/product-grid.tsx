"use client"

import { ProductCard } from "./product-card"

const mockProducts = [
  {
    id: "1",
    name: "Tazón de Cerámica Artesanal",
    price: 340000,
    image: "/handmade-ceramic-bowl-with-blue-glaze.jpg",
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
    name: "Tapiz Tejido de Pared",
    price: 380000,
    image: "/macrame-wall-hanging-with-natural-fibers.jpg",
    artisan: "Isabel Vargas",
    category: "Textiles",
    location: "Guacamayas, Boyacá",
    rating: 4.6,
    reviews: 15,
  },
  {
    id: "5",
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
    id: "6",
    name: "Aretes Miyuki Delicados",
    price: 140000,
    image: "/delicate-miyuki-bead-earrings-in-pastel-colors.jpg",
    artisan: "Sofía Herrera",
    category: "Miyuki",
    location: "Cartagena, Bolívar",
    rating: 4.8,
    reviews: 22,
  },
]

export function ProductGrid() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
          Mostrando {mockProducts.length} productos
        </p>
        <select className="border border-border rounded-md px-3 py-2 text-sm font-[family-name:var(--font-dm-sans)]">
          <option>Ordenar por: Destacados</option>
          <option>Precio: Menor a Mayor</option>
          <option>Precio: Mayor a Menor</option>
          <option>Más Recientes</option>
          <option>Más Populares</option>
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
