import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Sale {
  id: number
  customerName: string
  amount: number
  timestamp: string
  status: "completed" | "pending" | "failed"
}

interface RecentSalesProps {
  sales: Sale[]
}

export function RecentSales({ sales }: RecentSalesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Sales</CardTitle>
        <CardDescription>Latest transactions from your store</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sales.map((sale) => (
            <div key={sale.id} className="flex items-center justify-between pb-4 border-b last:border-0">
              <div className="flex-1">
                <p className="font-medium">{sale.customerName}</p>
                <p className="text-xs text-muted-foreground">{sale.timestamp}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">${sale.amount.toFixed(2)}</p>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    sale.status === "completed"
                      ? "bg-accent/10 text-accent"
                      : sale.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-destructive/10 text-destructive"
                  }`}
                >
                  {sale.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
