"use client"

import { Sidebar } from "@/components/sidebar"
import { InventoryTable } from "@/components/inventory-table"
import { ProductForm } from "@/components/product-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"

interface Product {
  id: number
  sku: string
  name: string
  category: string
  quantity: number
  reorderLevel: number
  unitPrice: number
  totalValue: number
  lastRestocked: string
}

const mockProducts: Product[] = [
  {
    id: 1,
    sku: "PRD-001",
    name: "Wireless Mouse",
    category: "Electronics",
    quantity: 45,
    reorderLevel: 20,
    unitPrice: 25.99,
    totalValue: 1169.55,
    lastRestocked: "2024-01-10",
  },
  {
    id: 2,
    sku: "PRD-002",
    name: "USB-C Cable",
    category: "Accessories",
    quantity: 8,
    reorderLevel: 30,
    unitPrice: 12.99,
    totalValue: 103.92,
    lastRestocked: "2023-12-28",
  },
  {
    id: 3,
    sku: "PRD-003",
    name: "Mechanical Keyboard",
    category: "Electronics",
    quantity: 32,
    reorderLevel: 15,
    unitPrice: 89.99,
    totalValue: 2879.68,
    lastRestocked: "2024-01-05",
  },
]

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>()
  const [showForm, setShowForm] = useState(false)

  const handleAddProduct = (data: Partial<Product>) => {
    if (selectedProduct) {
      setProducts(products.map((p) => (p.id === selectedProduct.id ? { ...p, ...data } : p)))
    } else {
      const newProduct: Product = {
        id: Math.max(...products.map((p) => p.id), 0) + 1,
        sku: data.sku || "",
        name: data.name || "",
        category: data.category || "",
        quantity: data.quantity || 0,
        reorderLevel: data.reorderLevel || 0,
        unitPrice: data.unitPrice || 0,
        totalValue: data.totalValue || 0,
        lastRestocked: new Date().toISOString().split("T")[0],
      }
      setProducts([...products, newProduct])
    }
    setShowForm(false)
    setSelectedProduct(undefined)
  }

  const handleEdit = (product: Product) => {
    setSelectedProduct(product)
    setShowForm(true)
  }

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id))
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setSelectedProduct(undefined)
  }

  const lowStockCount = products.filter((p) => p.quantity <= p.reorderLevel).length
  const totalInventoryValue = products.reduce((sum, p) => sum + p.totalValue, 0)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto md:ml-0">
        <header className="bg-card border-b border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Inventory</h2>
              <p className="text-muted-foreground mt-1">Manage your product inventory and stock levels</p>
            </div>
            <button
              onClick={() => {
                setSelectedProduct(undefined)
                setShowForm(!showForm)
              }}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              {showForm ? "Close" : "Add Product"}
            </button>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{products.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Low Stock Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${lowStockCount > 0 ? "text-destructive" : "text-accent"}`}>
                  {lowStockCount}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Inventory Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${totalInventoryValue.toFixed(2)}</div>
              </CardContent>
            </Card>
          </div>

          {/* Form and Table */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {showForm && (
              <div className="lg:col-span-1">
                <ProductForm product={selectedProduct} onSubmit={handleAddProduct} onCancel={handleCancel} />
              </div>
            )}
            <div className={showForm ? "lg:col-span-2" : "lg:col-span-3"}>
              <InventoryTable products={products} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
