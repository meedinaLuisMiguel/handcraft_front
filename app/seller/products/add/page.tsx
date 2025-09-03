import { AddProductForm } from "@/components/seller/add-product-form"
import { SellerHeader } from "@/components/seller/seller-header"
import { SellerSidebar } from "@/components/seller/seller-sidebar"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function AddProductPage() {
  return (
    <div className="min-h-screen bg-background">
      <SellerHeader />
      <div className="flex">
        <SellerSidebar />
        <main className="flex-1 p-6">
          <div className="max-w-4xl mx-auto">
            <Link href="/seller/products" className="inline-flex items-center text-primary hover:underline mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Products
            </Link>
            <AddProductForm />
          </div>
        </main>
      </div>
    </div>
  )
}
