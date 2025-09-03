import { DashboardStats } from "@/components/seller/dashboard-stats"
import { RecentOrders } from "@/components/seller/recent-orders"
import { ProductOverview } from "@/components/seller/product-overview"
import { SellerHeader } from "@/components/seller/seller-header"
import { SellerSidebar } from "@/components/seller/seller-sidebar"

export default function SellerDashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <SellerHeader />
      <div className="flex">
        <SellerSidebar />
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div>
              <h1 className="text-3xl font-bold font-[family-name:var(--font-space-grotesk)]">Dashboard</h1>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Welcome back! Here's what's happening with your shop.
              </p>
            </div>

            <DashboardStats />

            <div className="grid lg:grid-cols-2 gap-6">
              <RecentOrders />
              <ProductOverview />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
