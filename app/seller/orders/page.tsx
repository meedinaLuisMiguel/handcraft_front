import { OrderManagement } from "@/components/seller/order-management"
import { SellerHeader } from "@/components/seller/seller-header"
import { SellerSidebar } from "@/components/seller/seller-sidebar"

export default function SellerOrdersPage() {
  return (
    <div className="min-h-screen bg-background">
      <SellerHeader />
      <div className="flex">
        <SellerSidebar />
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            <OrderManagement />
          </div>
        </main>
      </div>
    </div>
  )
}
