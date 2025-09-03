import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Eye, Edit } from "lucide-react"

const topProducts = [
  {
    id: "1",
    name: "Ceramic Bowl",
    sales: 12,
    revenue: "$1,020",
    image: "/placeholder.svg",
  },
  {
    id: "2",
    name: "Miyuki Bracelet",
    sales: 8,
    revenue: "$360",
    image: "/placeholder.svg",
  },
  {
    id: "3",
    name: "Silver Ring",
    sales: 6,
    revenue: "$720",
    image: "/placeholder.svg",
  },
]

export function ProductOverview() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Top Products</CardTitle>
        <Link href="/seller/products/add">
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topProducts.map((product) => (
            <div key={product.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-muted rounded-md flex items-center justify-center">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-8 h-8 object-cover rounded"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium font-[family-name:var(--font-dm-sans)]">{product.name}</p>
                  <p className="text-xs text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                    {product.sales} sales
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium font-[family-name:var(--font-space-grotesk)]">
                  {product.revenue}
                </span>
                <div className="flex space-x-1">
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Eye className="w-3 h-3" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Edit className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
