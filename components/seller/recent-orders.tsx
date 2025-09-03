import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const recentOrders = [
  {
    id: "ORD-001",
    customer: "Sarah Johnson",
    avatar: "/placeholder.svg",
    product: "Ceramic Bowl",
    amount: "$85",
    status: "completed",
    date: "2 hours ago",
  },
  {
    id: "ORD-002",
    customer: "Mike Chen",
    avatar: "/placeholder.svg",
    product: "Miyuki Bracelet",
    amount: "$45",
    status: "processing",
    date: "5 hours ago",
  },
  {
    id: "ORD-003",
    customer: "Emma Davis",
    avatar: "/placeholder.svg",
    product: "Silver Ring",
    amount: "$120",
    status: "shipped",
    date: "1 day ago",
  },
]

export function RecentOrders() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Recent Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={order.avatar || "/placeholder.svg"} alt={order.customer} />
                  <AvatarFallback>{order.customer.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium font-[family-name:var(--font-dm-sans)]">{order.customer}</p>
                  <p className="text-xs text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                    {order.product} • {order.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge
                  variant={
                    order.status === "completed" ? "default" : order.status === "processing" ? "secondary" : "outline"
                  }
                >
                  {order.status}
                </Badge>
                <span className="text-sm font-medium font-[family-name:var(--font-space-grotesk)]">{order.amount}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
