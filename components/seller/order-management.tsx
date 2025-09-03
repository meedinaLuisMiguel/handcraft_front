import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Eye, Package, Truck } from "lucide-react"

const orders = [
  {
    id: "ORD-001",
    customer: {
      name: "Sarah Johnson",
      email: "sarah@example.com",
      avatar: "/placeholder.svg",
    },
    product: "Handcrafted Ceramic Bowl",
    quantity: 1,
    amount: "$85",
    status: "completed",
    date: "2024-01-15",
    shippingAddress: "123 Main St, New York, NY 10001",
  },
  {
    id: "ORD-002",
    customer: {
      name: "Mike Chen",
      email: "mike@example.com",
      avatar: "/placeholder.svg",
    },
    product: "Miyuki Seed Bead Bracelet",
    quantity: 2,
    amount: "$90",
    status: "processing",
    date: "2024-01-14",
    shippingAddress: "456 Oak Ave, Los Angeles, CA 90210",
  },
  {
    id: "ORD-003",
    customer: {
      name: "Emma Davis",
      email: "emma@example.com",
      avatar: "/placeholder.svg",
    },
    product: "Sterling Silver Ring",
    quantity: 1,
    amount: "$120",
    status: "shipped",
    date: "2024-01-13",
    shippingAddress: "789 Pine St, Chicago, IL 60601",
  },
]

export function OrderManagement() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-[family-name:var(--font-space-grotesk)]">Orders</h1>
        <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
          Manage your customer orders and fulfillment
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-[family-name:var(--font-space-grotesk)]">Order</TableHead>
                <TableHead className="font-[family-name:var(--font-space-grotesk)]">Customer</TableHead>
                <TableHead className="font-[family-name:var(--font-space-grotesk)]">Product</TableHead>
                <TableHead className="font-[family-name:var(--font-space-grotesk)]">Amount</TableHead>
                <TableHead className="font-[family-name:var(--font-space-grotesk)]">Status</TableHead>
                <TableHead className="font-[family-name:var(--font-space-grotesk)]">Date</TableHead>
                <TableHead className="w-[100px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium font-[family-name:var(--font-space-grotesk)]">{order.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={order.customer.avatar || "/placeholder.svg"} alt={order.customer.name} />
                        <AvatarFallback>{order.customer.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium font-[family-name:var(--font-dm-sans)]">
                          {order.customer.name}
                        </p>
                        <p className="text-xs text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                          {order.customer.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium font-[family-name:var(--font-dm-sans)]">{order.product}</p>
                      <p className="text-xs text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                        Qty: {order.quantity}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="font-[family-name:var(--font-space-grotesk)]">{order.amount}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        order.status === "completed"
                          ? "default"
                          : order.status === "processing"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-[family-name:var(--font-dm-sans)]">{order.date}</TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="w-4 h-4" />
                      </Button>
                      {order.status === "processing" && (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Package className="w-4 h-4" />
                        </Button>
                      )}
                      {order.status === "shipped" && (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Truck className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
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
