"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Plus, Search, MoreHorizontal, Edit, Eye, Trash2 } from "lucide-react"
import Link from "next/link"

const products = [
  {
    id: "1",
    name: "Handcrafted Ceramic Bowl",
    category: "Ceramics",
    price: "$85",
    stock: 12,
    status: "active",
    sales: 24,
    image: "/placeholder.svg",
  },
  {
    id: "2",
    name: "Miyuki Seed Bead Bracelet",
    category: "Miyuki",
    price: "$45",
    stock: 8,
    status: "active",
    sales: 18,
    image: "/placeholder.svg",
  },
  {
    id: "3",
    name: "Sterling Silver Ring",
    category: "Jewelry",
    price: "$120",
    stock: 5,
    status: "low_stock",
    sales: 31,
    image: "/placeholder.svg",
  },
  {
    id: "4",
    name: "Woven Wall Hanging",
    category: "Textiles",
    price: "$95",
    stock: 0,
    status: "out_of_stock",
    sales: 15,
    image: "/placeholder.svg",
  },
]

export function ProductManagement() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-[family-name:var(--font-space-grotesk)]">Products</h1>
          <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
            Manage your product listings and inventory
          </p>
        </div>
        <Link href="/seller/products/add">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </Link>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-2 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 font-[family-name:var(--font-dm-sans)]"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-[family-name:var(--font-space-grotesk)]">Product</TableHead>
                <TableHead className="font-[family-name:var(--font-space-grotesk)]">Category</TableHead>
                <TableHead className="font-[family-name:var(--font-space-grotesk)]">Price</TableHead>
                <TableHead className="font-[family-name:var(--font-space-grotesk)]">Stock</TableHead>
                <TableHead className="font-[family-name:var(--font-space-grotesk)]">Status</TableHead>
                <TableHead className="font-[family-name:var(--font-space-grotesk)]">Sales</TableHead>
                <TableHead className="w-[70px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-muted rounded-md flex items-center justify-center">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-8 h-8 object-cover rounded"
                        />
                      </div>
                      <span className="font-medium font-[family-name:var(--font-dm-sans)]">{product.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-[family-name:var(--font-dm-sans)]">{product.category}</TableCell>
                  <TableCell className="font-[family-name:var(--font-space-grotesk)]">{product.price}</TableCell>
                  <TableCell className="font-[family-name:var(--font-dm-sans)]">{product.stock}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        product.status === "active"
                          ? "default"
                          : product.status === "low_stock"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {product.status === "active"
                        ? "Active"
                        : product.status === "low_stock"
                          ? "Low Stock"
                          : "Out of Stock"}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-[family-name:var(--font-dm-sans)]">{product.sales}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
