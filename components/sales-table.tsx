"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface SalesTransaction {
  id: number
  orderNumber: string
  customerName: string
  totalAmount: number
  paymentMethod: string
  date: string
  status: "completed" | "pending" | "cancelled"
}

interface SalesTableProps {
  transactions: SalesTransaction[]
}

export function SalesTable({ transactions }: SalesTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sales Transactions</CardTitle>
        <CardDescription>All sales orders and transactions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">Order #</th>
                <th className="text-left py-3 px-4 font-semibold">Customer</th>
                <th className="text-left py-3 px-4 font-semibold">Amount</th>
                <th className="text-left py-3 px-4 font-semibold">Payment</th>
                <th className="text-left py-3 px-4 font-semibold">Date</th>
                <th className="text-left py-3 px-4 font-semibold">Status</th>
                <th className="text-left py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4 font-mono text-primary">{transaction.orderNumber}</td>
                  <td className="py-3 px-4">{transaction.customerName}</td>
                  <td className="py-3 px-4 font-semibold">${transaction.totalAmount.toFixed(2)}</td>
                  <td className="py-3 px-4">{transaction.paymentMethod}</td>
                  <td className="py-3 px-4">{transaction.date}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        transaction.status === "completed"
                          ? "bg-accent/10 text-accent"
                          : transaction.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
