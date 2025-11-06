"use client"

import { Sidebar } from "@/components/sidebar"
import { CreateSaleForm } from "@/components/create-sale-form"
import { SalesTable } from "@/components/sales-table"
import { useState } from "react"

const mockTransactions = [
  {
    id: 1,
    orderNumber: "ORD-001",
    customerName: "John Doe",
    totalAmount: 250.0,
    paymentMethod: "Cash",
    date: "2024-01-15",
    status: "completed" as const,
  },
  {
    id: 2,
    orderNumber: "ORD-002",
    customerName: "Jane Smith",
    totalAmount: 180.5,
    paymentMethod: "Card",
    date: "2024-01-15",
    status: "completed" as const,
  },
  {
    id: 3,
    orderNumber: "ORD-003",
    customerName: "Bob Johnson",
    totalAmount: 320.0,
    paymentMethod: "Digital Payment",
    date: "2024-01-14",
    status: "pending" as const,
  },
]

export default function SalesPage() {
  const [transactions, setTransactions] = useState(mockTransactions)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto md:ml-0">
        <header className="bg-card border-b border-border p-6">
          <h2 className="text-3xl font-bold tracking-tight">Sales</h2>
          <p className="text-muted-foreground mt-1">Manage sales transactions and orders</p>
        </header>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <CreateSaleForm />
            </div>
            <div className="lg:col-span-2">
              <SalesTable transactions={transactions} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
