"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { StatCard } from "@/components/stat-card"
import { RecentSales } from "@/components/recent-sales"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function DashboardPage() {
  const [sampleSales] = useState([
    { id: 1, customerName: "John Doe", amount: 250.0, timestamp: "2024-01-15 10:30", status: "completed" as const },
    { id: 2, customerName: "Jane Smith", amount: 180.5, timestamp: "2024-01-15 09:45", status: "completed" as const },
    { id: 3, customerName: "Bob Johnson", amount: 95.99, timestamp: "2024-01-15 08:20", status: "pending" as const },
    { id: 4, customerName: "Alice Brown", amount: 320.0, timestamp: "2024-01-14 16:15", status: "completed" as const },
    {
      id: 5,
      customerName: "Charlie Wilson",
      amount: 150.0,
      timestamp: "2024-01-14 14:00",
      status: "completed" as const,
    },
  ])

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto md:ml-0">
        <DashboardHeader />

        <div className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Total Sales"
              value="$12,450"
              description="This month"
              icon="💰"
              trend={{ value: 12, isPositive: true }}
            />
            <StatCard
              title="Orders"
              value="156"
              description="Completed orders"
              icon="📦"
              trend={{ value: 8, isPositive: true }}
            />
            <StatCard
              title="Customers"
              value="342"
              description="Active customers"
              icon="👥"
              trend={{ value: 5, isPositive: true }}
            />
            <StatCard
              title="Inventory Value"
              value="$45,230"
              description="Current stock"
              icon="📊"
              trend={{ value: 3, isPositive: false }}
            />
          </div>

          {/* Charts and Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Sales Overview</CardTitle>
                  <CardDescription>Monthly sales performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                    <p className="text-muted-foreground">Chart placeholder - Connect to your API for real data</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Top Products</CardTitle>
                  <CardDescription>Best sellers this month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "Product A", sales: 1250 },
                      { name: "Product B", sales: 980 },
                      { name: "Product C", sales: 850 },
                    ].map((product) => (
                      <div key={product.name} className="flex justify-between items-center">
                        <span className="text-sm">{product.name}</span>
                        <span className="font-semibold">${product.sales}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Recent Sales */}
          <RecentSales sales={sampleSales} />
        </div>
      </main>
    </div>
  )
}
